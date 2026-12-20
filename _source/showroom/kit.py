# Blender helpers for the showroom. Units: metres, Z up. Every building is modelled in its own frame:
# facade on y = 0 facing -Y, interior toward +Y, then placed around the courtyard.
import bpy, bmesh, glob, math, os, random
from mathutils import Vector, Matrix

HERE = os.path.dirname(os.path.abspath(__file__))
WORK = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
LIBS = [os.path.join(WORK, 'pizza-billboard', 'assets'), os.path.join(WORK, 'delby-3d', 'assets'), os.path.join(HERE, 'assets')]
R = random.Random(7)
PARENT = [None]


def find(kind, name):
    for a in LIBS:
        p = os.path.join(a, kind, name)
        if os.path.exists(p) or glob.glob(p + '*'): return p
    raise FileNotFoundError(kind + '/' + name)


# ------------------------------------------------------------------ materials
def sock(n, *names, out=False):
    for s in (n.outputs if out else n.inputs):
        if s.identifier in names or s.name in names: return s
    raise KeyError(names)


def new_mat(name):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree
    for n in list(nt.nodes): nt.nodes.remove(n)
    o = nt.nodes.new('ShaderNodeOutputMaterial'); b = nt.nodes.new('ShaderNodeBsdfPrincipled')
    nt.links.new(b.outputs[0], o.inputs['Surface']); return m, nt, b, o


def srgb(h):
    h = h.lstrip('#'); c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple(x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in c)


def plain(name, color, rough=.5, metal=0, bump=0, bscale=80, **kw):
    m, nt, b, o = new_mat(name); color = srgb(color) if isinstance(color, str) else color
    sock(b, 'Base Color').default_value = (*color, 1); sock(b, 'Roughness').default_value = rough; sock(b, 'Metallic').default_value = metal
    for k, v in kw.items(): sock(b, k).default_value = v
    nz = nt.nodes.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = 3.1; nz.inputs['Detail'].default_value = 8
    tc = nt.nodes.new('ShaderNodeTexCoord'); nt.links.new(tc.outputs['Object'], nz.inputs['Vector'])
    ma = nt.nodes.new('ShaderNodeMapRange'); nt.links.new(nz.outputs['Fac'], ma.inputs['Value'])   # nothing real has one even gloss
    ma.inputs['To Min'].default_value = max(0, rough - .07); ma.inputs['To Max'].default_value = min(1, rough + .09)
    nt.links.new(ma.outputs[0], sock(b, 'Roughness'))
    if bump:
        n2 = nt.nodes.new('ShaderNodeTexNoise'); n2.inputs['Scale'].default_value = bscale; n2.inputs['Detail'].default_value = 6
        nt.links.new(tc.outputs['Object'], n2.inputs['Vector'])
        bp = nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = bump; bp.inputs['Distance'].default_value = .004
        nt.links.new(n2.outputs['Fac'], bp.inputs['Height']); nt.links.new(bp.outputs[0], sock(b, 'Normal'))
    return m


MEAN = {}
def mean_colour(im):
    """Average colour of a texture in linear light, so materials can be set to a real-world brightness."""
    if im.filepath not in MEAN:
        import numpy as np
        c = im.copy(); c.scale(48, 48); px = np.array(c.pixels[:]).reshape(-1, 4)[:, :3]; px = np.where(px <= .04045, px / 12.92, ((px + .055) / 1.055) ** 2.4)
        MEAN[im.filepath] = px.mean(0); bpy.data.images.remove(c)
    return MEAN[im.filepath]


def tex(name, folder, size, hue=.5, sat=1, val=1, rmul=1, radd=0, nor=1, grime=0, rot=(0, 0, 0), tint=None, to=None, keep=.35):
    """to: target average colour (hex). keep: how much of the texture's own hue survives."""
    d = find('tex', folder); m, nt, b, o = new_mat(name)
    tc = nt.nodes.new('ShaderNodeTexCoord'); mp = nt.nodes.new('ShaderNodeMapping')
    mp.inputs['Scale'].default_value = (1 / size,) * 3; mp.inputs['Rotation'].default_value = rot; nt.links.new(tc.outputs['Object'], mp.inputs['Vector'])
    def im(pat, cs):
        g = glob.glob(os.path.join(d, f'*_{pat}_*'))
        if not g: return None
        t = nt.nodes.new('ShaderNodeTexImage'); t.image = bpy.data.images.load(g[0], check_existing=True); t.image.colorspace_settings.name = cs
        t.projection = 'BOX'; t.projection_blend = .15; nt.links.new(mp.outputs['Vector'], t.inputs['Vector']); return t.outputs['Color']
    col = im('diff', 'sRGB'); hs = nt.nodes.new('ShaderNodeHueSaturation')
    hs.inputs['Hue'].default_value = hue; hs.inputs['Saturation'].default_value = sat; hs.inputs['Value'].default_value = val
    nt.links.new(col, hs.inputs['Color']); col = hs.outputs[0]
    def mul(a, bcol):
        mx = nt.nodes.new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.blend_type = 'MULTIPLY'; sock(mx, 'Factor_Float').default_value = 1
        nt.links.new(a, sock(mx, 'A_Color'))
        if isinstance(bcol, tuple): sock(mx, 'B_Color').default_value = (*bcol, 1)
        else: nt.links.new(bcol, sock(mx, 'B_Color'))
        return sock(mx, 'Result_Color', out=True)
    if to:
        t = [n for n in nt.nodes if n.type == 'TEX_IMAGE'][0].image; mc = mean_colour(t); g = float(sum(mc) / 3); goal = srgb(to)
        ht = nt.nodes.new('ShaderNodeHueSaturation'); ht.inputs['Saturation'].default_value = keep; nt.links.new(col, ht.inputs['Color'])
        ga = [g + (float(c) - g) * keep for c in mc]; col = mul(ht.outputs[0], tuple(goal[i] / max(ga[i], .02) for i in range(3)))
    if tint: col = mul(col, srgb(tint))
    # large soft tone variation breaks up tiling
    nz = nt.nodes.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = .55; nz.inputs['Detail'].default_value = 5; nt.links.new(tc.outputs['Object'], nz.inputs['Vector'])
    rp = nt.nodes.new('ShaderNodeValToRGB'); rp.color_ramp.elements[0].position = .3; rp.color_ramp.elements[1].position = .72
    lo = .86 - grime; rp.color_ramp.elements[0].color = (lo, lo, lo * .985, 1); rp.color_ramp.elements[1].color = (1, 1, 1, 1)
    nt.links.new(nz.outputs['Fac'], rp.inputs['Fac']); col = mul(col, rp.outputs[0]); nt.links.new(col, sock(b, 'Base Color'))
    r = im('rough', 'Non-Color')
    if r:
        ma = nt.nodes.new('ShaderNodeMath'); ma.operation = 'MULTIPLY_ADD'; ma.use_clamp = True; ma.inputs[1].default_value = rmul; ma.inputs[2].default_value = radd
        nt.links.new(r, ma.inputs[0]); nt.links.new(ma.outputs[0], sock(b, 'Roughness'))
    n = im('nor_gl', 'Non-Color')
    if n and nor:
        nm = nt.nodes.new('ShaderNodeNormalMap'); nm.inputs['Strength'].default_value = nor; nt.links.new(n, nm.inputs['Color']); nt.links.new(nm.outputs[0], sock(b, 'Normal'))
    return m


def glass(name='glass', tint=(.93, .97, .955), wobble=.0009):
    """Thin architectural glass: see-through, lets sunlight in, mirrors the courtyard at an angle. Slight waviness like real panes."""
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree
    for n in list(nt.nodes): nt.nodes.remove(n)
    o = nt.nodes.new('ShaderNodeOutputMaterial'); t = nt.nodes.new('ShaderNodeBsdfTransparent'); t.inputs['Color'].default_value = (*tint, 1)
    g = nt.nodes.new('ShaderNodeBsdfGlossy'); g.inputs['Roughness'].default_value = .004; fr = nt.nodes.new('ShaderNodeFresnel'); fr.inputs['IOR'].default_value = 1.62
    tc = nt.nodes.new('ShaderNodeTexCoord'); nz = nt.nodes.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = 1.4; nt.links.new(tc.outputs['Object'], nz.inputs['Vector'])
    bp = nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = 1; bp.inputs['Distance'].default_value = wobble
    nt.links.new(nz.outputs['Fac'], bp.inputs['Height']); nt.links.new(bp.outputs[0], g.inputs['Normal'])
    mx = nt.nodes.new('ShaderNodeMixShader'); ge = nt.nodes.new('ShaderNodeNewGeometry'); iv = nt.nodes.new('ShaderNodeMath'); iv.operation = 'SUBTRACT'; iv.inputs[0].default_value = 1; nt.links.new(ge.outputs['Backfacing'], iv.inputs[1])
    fm = nt.nodes.new('ShaderNodeMath'); fm.operation = 'MULTIPLY'; nt.links.new(fr.outputs[0], fm.inputs[0]); nt.links.new(iv.outputs[0], fm.inputs[1])   # only the outer face reflects
    nt.links.new(fm.outputs[0], mx.inputs[0]); nt.links.new(t.outputs[0], mx.inputs[1]); nt.links.new(g.outputs[0], mx.inputs[2])
    nt.links.new(mx.outputs[0], o.inputs['Surface']); return m


def emit(name, color, s):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree
    for n in list(nt.nodes): nt.nodes.remove(n)
    o = nt.nodes.new('ShaderNodeOutputMaterial'); e = nt.nodes.new('ShaderNodeEmission'); e.inputs[0].default_value = (*color, 1); e.inputs[1].default_value = s
    nt.links.new(e.outputs[0], o.inputs['Surface']); return m


def decal(name, path):
    m, nt, b, o = new_mat(name); t = nt.nodes.new('ShaderNodeTexImage'); t.image = bpy.data.images.load(path, check_existing=True)
    nt.links.new(t.outputs['Color'], sock(b, 'Base Color')); nt.links.new(t.outputs['Alpha'], sock(b, 'Alpha')); sock(b, 'Roughness').default_value = .45; return m


# ------------------------------------------------------------------ geometry
def add(o, parent=None):
    bpy.context.scene.collection.objects.link(o); p = parent or PARENT[0]
    if p: o.parent = p
    return o


def empty(name, loc=(0, 0, 0), rz=0, parent=None):
    o = bpy.data.objects.new(name, None); add(o, parent); o.location = loc; o.rotation_euler = (0, 0, rz); return o


def bx(x0, x1, y0, y1, z0, z1, mat, bevel=.004, parent=None, name='b'):
    """Box with vertices in the building frame, so textures run continuously from piece to piece."""
    x0, x1 = sorted((x0, x1)); y0, y1 = sorted((y0, y1)); z0, z1 = sorted((z0, z1))
    v = [(x, y, z) for z in (z0, z1) for y in (y0, y1) for x in (x0, x1)]
    f = [(0, 2, 3, 1), (4, 5, 7, 6), (0, 1, 5, 4), (2, 6, 7, 3), (0, 4, 6, 2), (1, 3, 7, 5)]
    me = bpy.data.meshes.new(name); me.from_pydata(v, [], f); me.materials.append(mat); o = add(bpy.data.objects.new(name, me), parent)
    if bevel and min(x1 - x0, y1 - y0, z1 - z0) > bevel * 3:
        md = o.modifiers.new('b', 'BEVEL'); md.width = bevel; md.segments = 2; md.limit_method = 'ANGLE'
    return o


def cyl(x, y, z0, z1, r, mat, n=48, parent=None, axis='Z', r2=None, name='c'):
    me = bpy.data.meshes.new(name); bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=n, radius1=r, radius2=r if r2 is None else r2, depth=z1 - z0)
    if axis != 'Z': bmesh.ops.rotate(bm, verts=bm.verts, cent=(0, 0, 0), matrix=Matrix.Rotation(math.pi / 2, 3, 'Y' if axis == 'X' else 'X'))
    bm.to_mesh(me); bm.free(); me.materials.append(mat)
    for p in me.polygons: p.use_smooth = len(p.vertices) == 4
    o = add(bpy.data.objects.new(name, me), parent); o.location = (x, y, (z0 + z1) / 2); md = o.modifiers.new('b', 'BEVEL'); md.width = min(.004, r * .2); md.segments = 2; md.limit_method = 'ANGLE'
    return o


def arc(cx, cy, r, a0, a1, z0, z1, th, mat, n=40, parent=None):
    """Curved wall or glass, angles in radians."""
    v, f = [], []
    for i in range(n + 1):
        a = a0 + (a1 - a0) * i / n; c, s = math.cos(a), math.sin(a)
        for rr in (r, r + th):
            for z in (z0, z1): v.append((cx + c * rr, cy + s * rr, z))
    for i in range(n):
        k = i * 4; q = k + 4; f += [(k, q, q + 1, k + 1), (k + 2, k + 3, q + 3, q + 2), (k + 1, q + 1, q + 3, k + 3), (k, k + 2, q + 2, q)]
    f += [(0, 1, 3, 2), (n * 4, n * 4 + 2, n * 4 + 3, n * 4 + 1)]
    me = bpy.data.meshes.new('arc'); me.from_pydata(v, [], f); me.materials.append(mat)
    for p in me.polygons: p.use_smooth = True
    return add(bpy.data.objects.new('arc', me), parent)


def text(s, x, y, z, size, mat, depth=.03, font='/System/Library/Fonts/Avenir Next.ttc', spacing=1.12, parent=None):
    c = bpy.data.curves.new('t', 'FONT'); c.body = s; c.size = size; c.extrude = depth / 2; c.bevel_depth = .002; c.align_x = 'CENTER'; c.align_y = 'CENTER'; c.space_character = spacing
    try: c.font = bpy.data.fonts.load(font, check_existing=True)
    except Exception: pass
    c.materials.append(mat); o = add(bpy.data.objects.new('t', c), parent); o.location = (x, y - depth / 2, z); o.rotation_euler = (math.pi / 2, 0, 0); return o


def card(x, y, z, w, hgt, mat, parent=None):
    me = bpy.data.meshes.new('card'); me.from_pydata([(x - w / 2, y, z - hgt / 2), (x + w / 2, y, z - hgt / 2), (x + w / 2, y, z + hgt / 2), (x - w / 2, y, z + hgt / 2)], [], [(0, 1, 2, 3)])
    uv = me.uv_layers.new().data
    for i, c in enumerate(((0, 0), (1, 0), (1, 1), (0, 1))): uv[i].uv = c
    me.materials.append(mat); return add(bpy.data.objects.new('card', me), parent)


CACHE = {}
def model(name, x, y, z=0, rz=0, s=1, parent=None, pick=None):
    """Poly Haven model; repeat uses share mesh data. pick filters by object name."""
    key = (name, pick)
    if key not in CACHE:
        before = set(bpy.data.objects); d = find('models', name); g = glob.glob(os.path.join(d, '*.gltf'))[0]; bpy.ops.import_scene.gltf(filepath=g)
        new = [o for o in bpy.data.objects if o not in before]; bpy.context.view_layer.update()
        meshes = [(o.data, o.matrix_world.copy(), o.name) for o in new if o.type == 'MESH' and (not pick or o.name.endswith(pick))]
        for o in new: bpy.data.objects.remove(o, do_unlink=True)
        CACHE[key] = meshes
    root = empty(name, (x, y, z), rz, parent); root.scale = (s,) * 3
    for me, mw, nm in CACHE[key]:
        o = bpy.data.objects.new(nm, me); bpy.context.scene.collection.objects.link(o); o.parent = root; o.matrix_local = mw
    return root


def area(x, y, z, sx, sy, watts, color=(1, .86, .7), down=True, parent=None, rot=None):
    l = bpy.data.lights.new('a', 'AREA'); l.shape = 'RECTANGLE'; l.size = sx; l.size_y = sy; l.energy = watts; l.color = color
    o = add(bpy.data.objects.new('a', l), parent); o.location = (x, y, z)
    if rot: o.rotation_euler = rot
    o.visible_camera = False; return o


# ------------------------------------------------------------------ planting
def leaf_mat(name, color, light):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree
    for n in list(nt.nodes): nt.nodes.remove(n)
    o = nt.nodes.new('ShaderNodeOutputMaterial'); b = nt.nodes.new('ShaderNodeBsdfPrincipled'); tr = nt.nodes.new('ShaderNodeBsdfTranslucent'); mx = nt.nodes.new('ShaderNodeMixShader'); mx.inputs[0].default_value = .38
    at = nt.nodes.new('ShaderNodeAttribute'); at.attribute_name = 'tone'; rp = nt.nodes.new('ShaderNodeValToRGB'); rp.color_ramp.elements[0].color = (*srgb(color), 1); rp.color_ramp.elements[1].color = (*srgb(light), 1)
    nt.links.new(at.outputs['Fac'], rp.inputs[0]); nt.links.new(rp.outputs[0], sock(b, 'Base Color')); nt.links.new(rp.outputs[0], tr.inputs[0]); sock(b, 'Roughness').default_value = .42
    nt.links.new(b.outputs[0], mx.inputs[1]); nt.links.new(tr.outputs[0], mx.inputs[2]); nt.links.new(mx.outputs[0], o.inputs[0]); return m


def tree_mesh(seed, height, leaf_m, bark_m, leaf=.062, density=1.0, clear=1.9):
    """Branching skeleton with individual leaves: returns [wood mesh, leaf mesh]."""
    import numpy as np
    r = random.Random(seed); wood_v, wood_f, tips = [], [], []
    def limb(p, d, length, rad, level):
        n = 5 if level else 8; ring = 10 if level < 2 else 6; pts = [p.copy()]; dirs = [d.copy()]
        for i in range(n):
            d = (d + Vector((r.gauss(0, .10), r.gauss(0, .10), r.gauss(.03 if level else .02, .05))) * (1 if level else .45)).normalized(); p = p + d * length / n; pts.append(p.copy()); dirs.append(d.copy())
        base = len(wood_v)
        for i, (q, e) in enumerate(zip(pts, dirs)):
            a = e.orthogonal().normalized(); b = e.cross(a); rr = rad * (1 - .55 * i / n) * (1.35 if level == 0 and i == 0 else 1)
            for k in range(ring): t = 2 * math.pi * k / ring; wood_v.append(tuple(q + (a * math.cos(t) + b * math.sin(t)) * rr))
        for i in range(n):
            for k in range(ring): a0 = base + i * ring + k; a1 = base + i * ring + (k + 1) % ring; wood_f.append((a0, a1, a1 + ring, a0 + ring))
        if level >= 2:
            for q, e in list(zip(pts, dirs))[1:]: tips.append((q, e))
        if level < 4:
            kids = (7, 5, 4, 3)[level]
            for c in range(kids):
                t = r.uniform(.42 if level == 0 else .3, 1) if c else 1; i = min(n, int(t * n)); e = dirs[i]; a = e.orthogonal().normalized(); a.rotate(Matrix.Rotation(c * 2.4 + r.uniform(-.4, .4), 3, e))
                sp = r.uniform(.45, .85) if c else r.uniform(.1, .3); limb(pts[i], (e * math.cos(sp) + a * math.sin(sp) + Vector((0, 0, .12))).normalized(), length * r.uniform(.52, .72), rad * (1 - .5 * t) * r.uniform(.5, .66), level + 1)
    limb(Vector((0, 0, 0)), Vector((0, 0, 1)), clear + height * .2, height * .0165, 0)
    w = bpy.data.meshes.new('wood'); w.from_pydata(wood_v, [], wood_f); w.materials.append(bark_m)
    for q in w.polygons: q.use_smooth = True
    g = np.random.default_rng(seed); per = int(13 * density); P = np.array([t[0] for t in tips]).repeat(per, 0); D = np.array([t[1] for t in tips]).repeat(per, 0); n = len(P)
    P = P + g.normal(0, .085, (n, 3)); d = D * .5 + g.normal(0, .75, (n, 3)) + [0, 0, -.25]; d /= np.linalg.norm(d, axis=1)[:, None]; u = np.cross(d, g.normal(0, 1, (n, 3))); u /= np.linalg.norm(u, axis=1)[:, None]; nn = np.cross(d, u)
    L = leaf * g.uniform(.7, 1.3, n)[:, None]; shape = [(0, 0, 0), (.33, .22, .05), (.33, -.22, .05), (.7, .17, .04), (.7, -.17, .04), (1, 0, -.06), (.35, 0, -.02), (.7, 0, -.02)]
    V = np.stack([P + d * L * a + u * L * b + nn * L * c for a, b, c in shape], 1).reshape(-1, 3); base = np.arange(n)[:, None] * 8
    F = np.concatenate([base + np.array(f) for f in ((0, 6, 1, 1), (0, 2, 6, 6), (1, 6, 7, 3), (6, 2, 4, 7), (3, 7, 5, 5), (7, 4, 5, 5))]); tri = F[:, 2] == F[:, 3]
    faces = [tuple(f[:3]) for f in F[tri].tolist()] + [tuple(f) for f in F[~tri].tolist()]
    lm = bpy.data.meshes.new('leaves'); lm.from_pydata(V.tolist(), [], faces); lm.materials.append(leaf_m); at = lm.attributes.new('tone', 'FLOAT', 'POINT'); at.data.foreach_set('value', g.beta(2, 2.4, n).repeat(8).astype('f4'))
    for q in lm.polygons: q.use_smooth = True
    return [w, lm]


def grass_mesh(seed, m, blades=150, hgt=.62, spread=.16):
    import numpy as np
    g = np.random.default_rng(seed); V, F, T = [], [], []
    for _ in range(blades):
        a = g.uniform(0, 6.283); lean = abs(g.normal(.0, .42)) + .08; L = hgt * g.uniform(.55, 1.1); w = g.uniform(.0035, .0065); x, y = g.normal(0, spread * .4, 2); t = g.beta(2, 2); b = len(V); ca, sa = math.cos(a), math.sin(a)
        for i in range(7):
            s = i / 6; out = L * (s ** 1.9) * lean; z = L * (s - .42 * lean * s * s); ww = w * (1 - s * .92)
            V += [(x + ca * out - sa * ww, y + sa * out + ca * ww, z), (x + ca * out + sa * ww, y + sa * out - ca * ww, z)]; T += [t, t]
        F += [(b + i * 2, b + i * 2 + 1, b + i * 2 + 3, b + i * 2 + 2) for i in range(6)]
    me = bpy.data.meshes.new('grass'); me.from_pydata(V, [], F); me.materials.append(m); me.attributes.new('tone', 'FLOAT', 'POINT').data.foreach_set('value', np.array(T, 'f4')); return me


def place(meshes, x, y, z=0, rz=0, s=1):
    for me in meshes if isinstance(meshes, list) else [meshes]:
        o = add(bpy.data.objects.new(me.name, me)); o.location = (x, y, z); o.rotation_euler = (0, 0, rz); o.scale = (s,) * 3


# ------------------------------------------------------------------ render
def setup(samples, exposure=0.0):
    sc = bpy.context.scene; sc.render.engine = 'CYCLES'; cp = bpy.context.preferences.addons['cycles'].preferences
    cp.compute_device_type = 'METAL'; cp.refresh_devices()
    for d in cp.devices: d.use = d.type != 'CPU'
    c = sc.cycles; c.device = 'GPU'; c.samples = samples; c.use_adaptive_sampling = True; c.adaptive_threshold = .02
    c.use_denoising = True; c.denoiser = 'OPENIMAGEDENOISE'
    try: c.denoising_use_gpu = True
    except Exception: pass
    c.max_bounces = 10; c.diffuse_bounces = 4; c.glossy_bounces = 4; c.transmission_bounces = 6; c.transparent_max_bounces = 24
    c.sample_clamp_indirect = 6; c.caustics_reflective = False; c.caustics_refractive = False; c.blur_glossy = .5
    sc.render.use_persistent_data = True; sc.render.image_settings.file_format = 'PNG'; sc.render.image_settings.color_depth = '8'; sc.render.image_settings.compression = 20
    sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - Medium High Contrast'; sc.view_settings.exposure = exposure


def sky(hdri, strength, rot, clamp):
    w = bpy.data.worlds.new('w'); bpy.context.scene.world = w; w.use_nodes = True; nt = w.node_tree
    for n in list(nt.nodes): nt.nodes.remove(n)
    o = nt.nodes.new('ShaderNodeOutputWorld'); tc = nt.nodes.new('ShaderNodeTexCoord'); mp = nt.nodes.new('ShaderNodeMapping'); mp.inputs['Rotation'].default_value = (0, 0, rot)
    e = nt.nodes.new('ShaderNodeTexEnvironment'); e.image = bpy.data.images.load(glob.glob(find('hdri', hdri) + '*')[0]); e.image.colorspace_settings.name = 'Linear Rec.709'
    mn = nt.nodes.new('ShaderNodeVectorMath'); mn.operation = 'MINIMUM'; mn.inputs[1].default_value = (clamp,) * 3
    b = nt.nodes.new('ShaderNodeBackground'); b.inputs['Strength'].default_value = strength
    nt.links.new(tc.outputs['Generated'], mp.inputs[0]); nt.links.new(mp.outputs[0], e.inputs[0]); nt.links.new(e.outputs[0], mn.inputs[0]); nt.links.new(mn.outputs[0], b.inputs[0]); nt.links.new(b.outputs[0], o.inputs[0])


def sun(direction, strength, color=(1, .93, .82), angle=.55):
    l = bpy.data.lights.new('sun', 'SUN'); l.energy = strength; l.color = color; l.angle = math.radians(angle); o = bpy.data.objects.new('sun', l)
    bpy.context.scene.collection.objects.link(o); o.rotation_euler = (-Vector(direction)).to_track_quat('Z', 'Y').to_euler(); return o


def camera(loc, look, lens=None, fov=None, pano=False):
    c = bpy.data.cameras.new('cam'); o = bpy.data.objects.new('cam', c); bpy.context.scene.collection.objects.link(o); o.location = loc
    o.rotation_euler = (Vector(look) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); c.clip_start = .05; c.clip_end = 500
    if pano:
        c.type = 'PANO'; c.panorama_type = 'EQUIRECTANGULAR' if hasattr(c, 'panorama_type') else None
    elif fov: c.sensor_fit = 'HORIZONTAL'; c.angle = math.radians(fov)
    elif lens: c.lens = lens
    bpy.context.scene.camera = o; return o
