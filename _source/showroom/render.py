# blender -b --python render.py -- look <name> | still x y z tx ty tz fov w h out | pano <name|centre> w out | frames <name> out
import bpy, math, os, sys, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import kit as K, scene as S
a = sys.argv[sys.argv.index('--') + 1:]; mode = a[0]; bpy.ops.wm.read_factory_settings(use_empty=True)
spp = int(os.environ.get('SPP', 48)); K.setup(spp, float(os.environ.get('EXP', 0))); t0 = time.time(); poses = S.build(); print('BUILT', round(time.time() - t0, 1), len(bpy.data.objects), flush=True)
sc = bpy.context.scene
def shoot(out, w, h): sc.render.resolution_x, sc.render.resolution_y = w, h; sc.render.filepath = out; t = time.time(); bpy.ops.render.render(write_still=True); print('DONE', out, round(time.time() - t, 1), flush=True)
if mode == 'tests':                                         # several quick looks from one build
    out = a[1]; W = int(a[2]); 
    for n in a[3:]:
        if n == 'centre': K.camera((0, -6.5, 1.65), (0, 9, 2.2), fov=88)
        elif n == 'left': K.camera((2.5, -4.5, 1.65), (-11, 1.5, 2.1), fov=85)
        elif n == 'right': K.camera((-2.5, -5, 1.65), (11, 0, 2.2), fov=85)
        elif n == 'south': K.camera((0, 3, 1.65), (0, -20, 2.5), fov=85)
        else:
            nm, _, t = n.partition('@'); poses[nm](float(t or 0)); e, l = S.station(nm); K.camera(e, (l[0], l[1], 1.62), fov=72)
        shoot(f'{out}/{n}.png', W, W * 9 // 16)
        if '@' in n: poses[n.split('@')[0]](0)
if mode == 'names':
    for k in ('pachira_aquatica_01', 'potted_plant_02', 'potted_plant_04', 'street_lamp_01'): print('MODEL', k, [(n, tuple(round(v, 2) for v in mw.translation), tuple(round(v, 2) for v in me.vertices[0].co)) for me, mw, n in K.CACHE.get((k, None), [])])
if mode == 'hero':
    out, w, h = a[1], int(a[2]), int(a[3]); poses['double'](float(a[4])); K.camera((-1.2, 1.6, 1.5), (-5.9, 9.0, 2.15), fov=62); shoot(out, w, h)
def moving(nm):
    """Camera for the close view and the part of its frame the door ever touches."""
    e, l = S.station(nm); cam = K.camera(e, (l[0], l[1], 1.45), fov=74); sc.render.resolution_x, sc.render.resolution_y = 2000, 1500
    from bpy_extras.object_utils import world_to_camera_view as w2c
    f = bpy.data.objects[nm]; start = {}; xs, ys = [], []; objs = [o for o in bpy.data.objects if o.type == 'MESH' and nm in chain(o)]
    poses[nm](0); bpy.context.view_layer.update(); start = {o.name: o.matrix_world.copy() for o in objs}
    for t in (0, .25, .5, .75, 1):
        poses[nm](t); bpy.context.view_layer.update()
        for o in objs:
            if any(abs(a - b) > 1e-4 for r, q in zip(o.matrix_world, start[o.name]) for a, b in zip(r, q)) or (o.name in hit):
                hit.add(o.name)
                for c in o.bound_box: v = w2c(sc, cam, o.matrix_world @ __import__('mathutils').Vector(c)); xs.append(v.x); ys.append(v.y)
    for o in objs:
        if o.name in hit:
            for c in o.bound_box: v = w2c(sc, cam, start[o.name] @ __import__('mathutils').Vector(c)); xs.append(v.x); ys.append(v.y)
    return cam, e, (l[0], l[1], 1.45), (max(0, min(xs) - .03), min(1, max(xs) + .03), max(0, min(ys) - .06), min(1, max(ys) + .03))
def chain(o):
    r = []
    while o: r.append(o.name); o = o.parent
    return r
hit = set()
if mode == 'pano':                                          # pano <w> <out dir> names...
    W = int(a[1])
    for nm in a[3:]:
        e = (0, -3.2, S.EYE) if nm == 'centre' else S.station(nm)[0]
        if nm in S.LIFT: sc.view_settings.exposure = float(os.environ.get('EXP', 0)) + S.LIFT[nm]
        else: sc.view_settings.exposure = float(os.environ.get('EXP', 0))
        c = K.camera(e, (e[0], e[1] + 1, e[2]), pano=True); shoot(f'{a[2]}/{nm}.png', W, W // 2)
if mode == 'seq':                                           # seq <frames> <out dir> <scale%> names...
    import json; N = int(a[1]); meta = {}
    for nm in a[4:]:
        hit.clear(); cam, e, look, (x0, x1, y0, y1) = moving(nm); k = int(a[3]) / 100; sc.render.resolution_percentage = int(a[3]); sc.render.use_border = sc.render.use_crop_to_border = True
        sc.render.border_min_x, sc.render.border_max_x, sc.render.border_min_y, sc.render.border_max_y = x0, x1, y0, y1; sc.view_settings.exposure = float(os.environ.get('EXP', 0)) + S.LIFT.get(nm, 0)
        meta = dict(eye=e, look=look, fov=74, aspect=2000 / 1500, box=[x0, x1, y0, y1], frames=N); os.makedirs(f'{a[2]}/{nm}', exist_ok=True); json.dump(meta, open(f'{a[2]}/{nm}/meta.json', 'w')); print('INFO2', nm, meta, flush=True)
        for i in range(N):
            f = f'{a[2]}/{nm}/{i:02d}.png'
            if os.path.exists(f): continue
            t = i / N if nm == 'revolving' else (lambda q: q * q * (3 - 2 * q))(i / (N - 1)); poses[nm](t); shoot(f, 2000, 1500)
        poses[nm](0)
if mode == 'comps':                                         # comps <out> <w> <h> then x,y,z,tx,ty,tz,fov ...
    poses['double'](.8)
    for i, v in enumerate(a[4:]): q = [float(n) for n in v.split(',')]; K.camera(q[:3], q[3:6], fov=q[6]); shoot(f'{a[1]}/comp{i}.png', int(a[2]), int(a[3]))
HERO = ((-2.2, -1.2, 1.4), (-9.0, 9.0, 2.45), 70)
if mode == 'herostill': poses['double'](.92); K.camera(HERO[0], HERO[1], fov=HERO[2]); shoot(a[1], int(a[2]), int(a[2]) // 2)
if mode == 'heroseq':                                       # heroseq <frames> <dir> <w> : one full plate plus the doorway region of every frame
    import json; N, d, W = int(a[1]), a[2], int(a[3]); os.makedirs(d, exist_ok=True); K.camera(HERO[0], HERO[1], fov=HERO[2]); sc.render.resolution_x, sc.render.resolution_y = W, W // 2
    poses['double'](0); shoot(f'{d}/plate.png', W, W // 2) if not os.path.exists(f'{d}/plate.png') else None
    from bpy_extras.object_utils import world_to_camera_view as w2c; from mathutils import Vector
    f = bpy.data.objects['double']; q = [w2c(sc, sc.camera, f.matrix_world @ Vector(p)) for p in ((-2.65, -.2, 0), (2.65, -.2, 0), (-2.65, -.2, 2.7), (2.65, -.2, 2.7), (-2.65, 0, 0), (2.65, 0, 0), (-1.8, -1.6, 0), (2.2, -1.6, 0))]
    x0, x1, y0, y1 = min(v.x for v in q), max(v.x for v in q), min(v.y for v in q), max(v.y for v in q); sc.render.use_border = sc.render.use_crop_to_border = True; sc.render.border_min_x, sc.render.border_max_x, sc.render.border_min_y, sc.render.border_max_y = x0, x1, y0, y1
    json.dump(dict(x=round(x0 * W), y=round((1 - y1) * W / 2)), open(f'{d}/meta.json', 'w'))
    for i in range(N):
        if not os.path.exists(f'{d}/{i:02d}.png'): t = i / (N - 1); poses['double'](.92 * t * t * (3 - 2 * t)); shoot(f'{d}/{i:02d}.png', W, W // 2)
if mode == 'heromob': poses['double'](.92); K.camera((-3.3, .9, 1.5), (-5.75, 9.0, 2.25), fov=56); shoot(a[1], int(a[2]), int(a[2]))
if mode == 'court': poses['double'](.9); poses['swing'](0); K.camera((0, -5.4, 1.62), (0, 9, 3.5), fov=96); shoot(a[1], int(a[2]), int(a[2]) // 2)
if mode == 'cards':                                         # one photograph of each door, open
    for nm in a[3:]: poses[nm](.5 if nm == 'revolving' else .92); e, l = S.station(nm); sc.view_settings.exposure = float(os.environ.get('EXP', 0)) + S.LIFT.get(nm, 0); K.camera(e, (l[0], l[1], 1.5), fov=60 if nm in ('swing', 'existing') else 66); shoot(f'{a[1]}/{nm}.png', int(a[2]), round(int(a[2]) * .69)); poses[nm](0)
if mode == 'plates':                                        # plates <w> <dir> names... : the whole front view, sharp, with the door shut and open
    W = int(a[1]); os.makedirs(a[2], exist_ok=True)
    for nm in a[3:]:
        e, l = S.station(nm); K.camera(e, (l[0], l[1], 1.45), fov=74); sc.view_settings.exposure = float(os.environ.get('EXP', 0)) + S.LIFT.get(nm, 0)
        for t in ((0,) if nm == 'revolving' else (0, 1)):
            f = f'{a[2]}/{nm}-{t}.png'
            if not os.path.exists(f): poses[nm](t); shoot(f, W, W * 3 // 4)
        poses[nm](0)
if mode == 'mobseq':                                        # mobseq <frames> <dir> <w> : the phone hero, doorway region of every frame
    import json; from bpy_extras.object_utils import world_to_camera_view as w2c; from mathutils import Vector
    N, d, W = int(a[1]), a[2], int(a[3]); os.makedirs(d, exist_ok=True); K.camera((-3.3, .9, 1.5), (-5.75, 9.0, 2.25), fov=56); sc.render.resolution_x = sc.render.resolution_y = W; poses['double'](0)
    if not os.path.exists(f'{d}/plate.png'): shoot(f'{d}/plate.png', W, W)
    f = bpy.data.objects['double']; q = [w2c(sc, sc.camera, f.matrix_world @ Vector(p)) for p in ((-2.65, -.2, 0), (2.65, -.2, 0), (-2.65, -.2, 2.7), (2.65, -.2, 2.7), (-2.65, 0, 0), (2.65, 0, 0), (-1.8, -1.6, 0), (2.2, -1.6, 0))]
    x0, x1, y0, y1 = (max(0, min(1, v)) for v in (min(v.x for v in q), max(v.x for v in q), min(v.y for v in q), max(v.y for v in q))); sc.render.use_border = sc.render.use_crop_to_border = True; sc.render.border_min_x, sc.render.border_max_x, sc.render.border_min_y, sc.render.border_max_y = x0, x1, y0, y1
    json.dump(dict(x=round(x0 * W), y=round((1 - y1) * W)), open(f'{d}/meta.json', 'w'))
    for i in range(N):
        if not os.path.exists(f'{d}/{i:02d}.png'): t = i / (N - 1); poses['double'](.92 * t * t * (3 - 2 * t)); shoot(f'{d}/{i:02d}.png', W, W)
