# The courtyard: six entrances, each with its own building, interior and automatic door.
import bpy, math, os, random
import kit as K
from kit import bx, cyl, arc, text, card, model, area, empty, tex, plain, glass, emit

H = 2.45                       # clear opening height
R = random.Random(11)
BAR, DEEP = .052, .045         # aluminium stile width and panel thickness
M = {}


def materials():
    M.update(
        pave=tex('pave', 'square_concrete_pavers', 2.4, to='#948C81', nor=.8, grime=.1), tiles=tex('tiles', 'concrete_tile_facade', 3.2, to='#C6BCAB', nor=.8),
        stone=tex('stone', 'rectangular_facade_tiles', 2.6, to='#CFC4B0', nor=.9), brick=tex('brick', 'red_brick_03', 1.9, to='#9C5A45', keep=.85, nor=1.2, grime=.05),
        conc=tex('conc', 'concrete_wall_008', 2.6, to='#B4B0A8', nor=.6), render=tex('render', 'plastered_wall_04', 3.2, to='#E6E1D6', keep=.2, nor=.5),
        paint=tex('paint', 'concrete_wall_008', 3.4, to='#57616B', keep=.15, nor=.5), oak=tex('oak', 'oak_veneer_02', 1.0, val=1.0, nor=.5, rmul=.8), walnut=tex('walnut', 'walnut_veneer', 1.8, val=1.0, nor=.5),
        terrazzo=tex('terrazzo', 'terrazzo_tiles', 2.0, val=1.05, rmul=.45, nor=.3), marble=tex('marble', 'marble_01', 1.5, val=1.05, rmul=.5, nor=.3), floor=tex('floor', 'smooth_concrete_floor', 2.0, to='#AAA59B', keep=.4, rmul=.55, nor=.4), lino=tex('lino', 'smooth_concrete_floor', 3.0, to='#B9B6AE', keep=.15, rmul=.5, nor=.2),
        boards=tex('boards', 'plank_flooring_02', 1.98, to='#A58058', keep=.7, rmul=.7), asphalt=tex('asphalt', 'asphalt_02', 3, val=.9),
        alu=plain('alu', (.62, .63, .64), .3, 1), dark=plain('dark', (.035, .037, .04), .38, .6), black=plain('black', (.012, .012, .013), .45), steel=plain('steel', (.55, .55, .56), .22, 1),
        brass=plain('brass', (.56, .40, .19), .28, 1), white=plain('white', '#E9E8E3', .55), warmwhite=plain('warmwhite', '#E4DDCF', .7, bump=.15), navy=plain('navy', '#14233D', .5), red=plain('red', '#C8161C', .42),
        glass=glass(), film=plain('film', (.86, .88, .88), .6), rubber=plain('rubber', (.02, .02, .02), .8, bump=.5, bscale=300), coir=plain('coir', (.028, .029, .032), .95, bump=1, bscale=420),
        soil=plain('soil', (.05, .035, .025), .95, bump=1, bscale=40), lamp=emit('lamp', (1, .84, .62), 14), tube=emit('tube', (1, .94, .85), 7), screen=emit('screen', (.5, .7, 1), 1.2),
        logo=K.decal('logo', os.path.join(K.HERE, '..', 'images', 'logo-footer.png')))


# ------------------------------------------------------------------ door parts
def plant(x, y, z=0, rz=0, s=1):
    """One money tree in a pot (the model file holds four, side by side)."""
    v = 'abcd'[int(abs(x * 7 + y * 3)) % 4]; off = {'a': -2, 'b': 0, 'c': 1.98, 'd': 4}[v]; c, n = math.cos(rz) * s, math.sin(rz) * s
    model('pachira_aquatica_01', x - off * c, y - off * n, z + .34, rz, s, pick='_' + v); cyl(x, y, z, z + .42, .2, M['white'], 48, r2=.25); cyl(x, y, z + .38, z + .4, .225, M['soil'], 32)


def panel(x, w, y, parent=None, hgt=H, mat='alu', marks=True, mid=False, rail=.1):
    """Framed glass panel, left edge at x. Returns its empty so it can slide."""
    e = empty('panel', (x, y, 0), parent=parent); a = M[mat]; d = DEEP / 2
    bx(0, BAR, -d, d, .012, hgt, a, .003, e); bx(w - BAR, w, -d, d, .012, hgt, a, .003, e)
    bx(BAR, w - BAR, -d, d, hgt - BAR, hgt, a, .003, e); bx(BAR, w - BAR, -d, d, .012, .012 + rail, a, .003, e)
    if mid: bx(BAR, w - BAR, -d, d, 1.0, 1.05, a, .003, e)
    bx(BAR - .008, w - BAR + .008, -.005, .005, rail, hgt - BAR + .008, M['glass'], 0, e)
    for s in (0, 1): bx(BAR + s * (w - 2 * BAR) - .004, BAR + s * (w - 2 * BAR) + .004, -.012, .012, rail, hgt - BAR, M['rubber'], 0, e)
    if marks:                                                # contrast strip required on glass doors in Australia
        n = max(3, int((w - .16) / .1)); st = (w - .16) / n
        for i in range(n): bx(.08 + st * (i + .25), .08 + st * (i + .75), -.0062, -.0056, .99, 1.04, M['film'], 0, e)
    return e


def header(w, mat='alu', y=0, logo=True, z=H, hh=.2):
    a = M[mat]; bx(-w / 2, w / 2, y - .17, y + .06, z + .01, z + hh, a, .006); bx(-w / 2, w / 2, y - .172, y - .168, z + .03, z + .034, M['black'], 0)
    s = empty('sensor', (0, y - .185, z + .075)); bx(-.13, .13, -.03, .02, -.028, .028, M['black'], .012, s); bx(-.03, .03, -.0315, -.0295, -.012, .012, M['screen'], 0, s) if False else None
    cyl(.09, -.031, -.004, .004, .004, M['red'], 12, s, 'Y')
    if logo: card(-w / 2 + .42, y - .1735, z + hh * .55, .2, .12, M['logo'])


def track(w, y=0): bx(-w / 2, w / 2, y - .09, y + .06, -.002, .006, M['steel'], .002)


def mat_in(w, d0=-1.5, d1=-.12): bx(-w / 2, w / 2, d0, d1, -.02, .006, M['coir'], .003)


def downlight(x, y, z, watts=24):
    cyl(x, y, z - .004, z + .01, .055, M['lamp'], 24); arcring = cyl(x, y, z - .006, z + .008, .07, M['white'], 32); l = bpy.data.lights.new('s', 'SPOT'); l.energy = watts * 4; l.color = (1, .84, .64)
    l.spot_size = math.radians(95); l.spot_blend = .8; l.shadow_soft_size = .05; o = K.add(bpy.data.objects.new('s', l)); o.location = (x, y, z - .03)


# ------------------------------------------------------------------ shells
def shell(W, top, opening, wall, floor, depth=7.5, ceil=3.3, inner='warmwhite', holes=(), ohead=H + .2, thick=.32):
    """Front wall with an opening (and extra window holes: x0,x1,z0,z1), plus an interior room."""
    m = M[wall] if isinstance(wall, str) else wall; o = opening / 2
    cuts = sorted([(-o, o, 0, ohead)] + list(holes)); x = -W / 2
    for a, b, z0, z1 in cuts:
        if a > x: bx(x, a, 0, thick, 0, top, m, .006)
        bx(a, b, 0, thick, z1, top, m, .006)
        if z0 > 0: bx(a, b, 0, thick, 0, z0, m, .006)
        x = b
    if x < W / 2: bx(x, W / 2, 0, thick, 0, top, m, .006)
    i = M[inner]; w = W / 2 - .15
    bx(-w, w, .03, depth, -.12, .005, M[floor], 0); bx(-w, w, thick, depth, ceil, ceil + .1, M['white'], 0)
    bx(-w, -w + .1, thick, depth, 0, ceil, i, 0); bx(w - .1, w, thick, depth, 0, ceil, i, 0); bx(-w, w, depth, depth + .1, 0, ceil, i, 0)
    bx(-W / 2, W / 2, depth + .1, depth + .3, 0, top, m, 0); bx(-W / 2, W / 2, thick, depth + .3, top - .12, top, M['conc'], 0)    # back and roof stop light leaks
    for s in (-1, 1): bx(s * (W / 2 - .14), s * W / 2, thick, depth + .3, 0, top, m, 0)
    bx(-W / 2 - .05, W / 2 + .05, -.06, thick + .05, top, top + .07, M['dark'], .006)                                             # parapet cap


def window(a, b, z0, z1, mat='dark', mull=1, y=.12):
    m = M[mat]; t = .05
    for x in (a, b - t): bx(x, x + t, y - .05, y + .05, z0, z1, m, .003)
    for z in (z0, z1 - t): bx(a, b, y - .05, y + .05, z, z + t, m, .003)
    for i in range(1, mull): c = a + (b - a) * i / mull; bx(c - t / 2, c + t / 2, y - .045, y + .045, z0, z1, m, .003)
    bx(a + t * .8, b - t * .8, y - .005, y + .005, z0 + t * .8, z1 - t * .8, M['glass'], 0)


def shelf_bay(x, y, w, hgt, n, palette, parent=None, deep=.45, rz=0):
    """Stocked shop shelving: hundreds of small packs, slightly uneven like a real shop."""
    e = empty('bay', (x, y, 0), rz, parent); bx(-w / 2, w / 2, deep - .02, deep, 0, hgt, M['white'], 0, e)
    for s in (-1, 1): bx(s * w / 2 - .015, s * w / 2 + .015, 0, deep, 0, hgt, M['white'], .002, e)
    gap = hgt / n
    for i in range(n):
        z = .08 + i * gap; bx(-w / 2, w / 2, 0, deep, z - .025, z, M['white'], .002, e); cx = -w / 2 + .03
        while cx < w / 2 - .08:
            kind = R.random(); can = kind < .45; ww = R.uniform(.066, .085) if can else R.uniform(.1, .22); hh = R.uniform(.1, .13) if can else R.uniform(gap * .4, gap * .78); m = R.choice(palette); rep = R.randint(3, 7) if can else R.randint(1, 3)
            if can and R.random() < .6: hh *= 1.9
            for _ in range(rep):
                if cx + ww > w / 2 - .02: cx = 9; break
                if R.random() > .04:
                    j = R.uniform(0, .025)
                    (cyl(cx + ww / 2, .1 + j, z, z + hh, ww * .46, m, 16, e) if can else bx(cx + .004, cx + ww - .004, .03 + j, .2 + j, z, z + hh, m, .003, e))
                cx += ww
    return e


# ------------------------------------------------------------------ buildings. Each returns pose(t), t = 0 closed, 1 open
def arcade():
    """Double sliding: shopping arcade."""
    W, w = 10.6, 1.25; shell(W, 6.4, w * 4 + .1, 'tiles', 'terrazzo', 11, 3.6, holes=((-4.95, -2.85, .35, 2.65), (2.85, 4.95, .35, 2.65)))
    for s in (-1, 1): window(s * 4.95 if s < 0 else 2.85, -2.85 if s < 0 else 4.95, .35, 2.65)
    # timber canopy with real downlights
    bx(-3.3, 3.3, -2.0, 0, 2.98, 3.2, M['dark'], .01)
    for i in range(46): x = -3.22 + i * .1415; bx(x, x + .105, -1.95, -.02, 2.945, 2.985, M['oak'], .003)
    for x in (-2.3, -.78, .78, 2.3): downlight(x, -1.0, 2.94, 20)
    text('THE ARCADE', 0, -.0, 4.35, .52, M['dark'], .05)
    panel(-w * 2, w, 0); panel(w, w, 0); a = panel(-w, w + .02, -.075); b = panel(-.02, w + .02, -.075); header(w * 4 + .1); track(w * 4); mat_in(3.2)
    # inside: a small mall
    pal = [plain(f'g{i}', c, .6) for i, c in enumerate(('#8C3B2E', '#D9C7A6', '#34495E', '#A7B59E', '#C98F52', '#EEE9DF', '#5B6B5A', '#2E2B29'))]
    for s in (-1, 1):
        for k in range(2):
            y0 = 1.3 + k * 4.4; x = s * 3.0
            for z0, z1, mm in ((0, .12, 'dark'), (2.7, 3.6, 'warmwhite')): bx(x, s * 5.1, y0, y0 + 3.9, z0, z1, M[mm], .004)
            for yy in (y0, y0 + 1.95, y0 + 3.86): bx(x - .03, x + .03, yy, yy + .05, .12, 2.7, M['dark'], .003)
            bx(x - .004, x + .004, y0, y0 + 3.9, .12, 2.7, M['glass'], 0); shelf_bay(s * 4.75, y0 + 1.95, 3.6, 2.2, 5, pal, deep=.3, rz=-s * math.pi / 2)
            area(s * 4.1, y0 + 1.95, 2.65, 1.6, 3.4, 260); bx(s * 3.5 - .35, s * 3.5 + .35, y0 + 1.2, y0 + 2.7, 0, .75, M['oak'], .006)
            for q in range(5): bx(s * 3.5 - .25, s * 3.5 + .2, y0 + 1.28 + q * .28, y0 + 1.48 + q * .28, .75, .8 + R.uniform(.02, .1), R.choice(pal), .006)
    for y in (2.2, 4.8, 7.4, 10): bx(-.9, .9, y, y + .09, 3.585, 3.6, M['tube'], 0); area(0, y, 3.5, 3, 1.2, 150, (1, .92, .82))
    plant(-1.9, 6.6, 0, .4, 1.25); plant(1.9, 3.2, 0, 1.2, .95); bx(-2.95, 2.95, 10.5, 10.6, 0, 3.6, M['walnut'], 0)
    bx(-.9, .9, 8.4, 8.9, .0, .42, M['oak'], .01)
    def pose(t): d = t * (w - .1); a.location.x = -w - d; b.location.x = -.02 + d
    return pose


def grocer():
    """Telescopic sliding: supermarket, very wide opening."""
    W, w = 10.6, .86; shell(W, 5.4, w * 6 + .1, 'conc', 'floor', 10, 3.5, holes=((-4.95, -2.95, .9, 2.65), (2.95, 4.95, .9, 2.65)))
    window(-4.95, -2.95, .9, 2.65); window(2.95, 4.95, .9, 2.65)
    bx(-W / 2, W / 2, -1.35, 0, 3.05, 3.28, M['navy'], .01); bx(-W / 2 + .05, W / 2 - .05, -1.3, -.02, 3.02, 3.05, M['white'], 0)
    for x in (-3.6, -1.3, 1.3, 3.6): downlight(x, -.7, 3.02, 16)
    text('FRESH GROCER', 0, 0, 4.25, .5, M['navy'], .05)
    panel(-w * 3, w, 0); panel(w * 2, w, 0); sl = panel(-w * 2, w, -.065); fl = panel(-w, w + .01, -.13); sr = panel(w, w, -.065); fr = panel(-.01, w + .01, -.13)
    header(w * 6 + .1, y=-.03); track(w * 6, -.04); mat_in(3.6, -1.6, -.2)
    fruit = [plain(f'f{i}', c, .4, Subsurface_Weight=0) if False else plain(f'f{i}', c, .42) for i, c in enumerate(('#C8371B', '#E08A1E', '#7FA63A', '#E3C12F', '#5B2A3C', '#4E7F3A', '#B8482C'))]
    packs = [plain(f'p{i}', c, .5) for i, c in enumerate(('#9E3B2E', '#E9DCC0', '#39596F', '#C99A3A', '#5C7A54', '#E6E4DD', '#7A5136', '#BE7045', '#2A3340', '#D8C7A0', '#8FA58A'))]
    for s in (-1, 1):                                                            # angled fruit crates near the door
        for c in range(4):
            ex = s * (2.5 + .02); ey = 1.5 + c * .95; e = empty('crate', (ex, ey, .55)); e.rotation_euler = (0, s * -.3, 0); bx(-.5, .5, -.42, .42, 0, .16, M['oak'], .006, e); m = fruit[(c + (s > 0) * 3) % 7]
            for i in range(9):
                for j in range(8): cr = .052; o = cyl(0, 0, 0, .01, cr, m, 4, e) if False else ball(e, -.43 + i * .107 + R.uniform(-.01, .01), -.36 + j * .103 + R.uniform(-.01, .01), .18 + R.uniform(-.01, .025), cr, m)
            bx(ex - .45, ex + .45, ey - .4, ey + .4, 0, .5, M['oak'], .006)
    for x in (-3.5, -1.2, 1.2, 3.5):
        for side in (0, 1): shelf_bay(x + (-.02 if side else .02), 7.4, 3.4, 1.9, 5, packs, deep=.4, rz=math.pi / 2 if side else -math.pi / 2)
    shelf_bay(0, 9.4, 9.6, 2.4, 6, packs, deep=.4)
    for x in (-3.5, -1.2, 1.2, 3.5): shelf_bay(x, 5.1, .86, 1.8, 4, packs, deep=.4)                     # aisle ends
    for s in (-1, 1): shelf_bay(s * 3.95, 1.0, 1.9, 2.6, 5, packs, deep=.35)
    for s in (-1, 1): bx(s * 2.35 - .5, s * 2.35 + .5, 5.0, 5.06, 2.25, 2.62, M['navy'], .006); text(('FRUIT', 'PANTRY')[s > 0], s * 2.35, 4.99, 2.43, .17, M['white'], .01)
    for x in (-3.4, 0, 3.4):
        for y in (2, 4.6, 7.2, 9): bx(x - .7, x + .7, y - .05, y + .05, 3.4, 3.44, M['tube'], 0); area(x, y, 3.36, 1.6, .6, 75, (1, .95, .88))
    def pose(t): d = t * (w - .06); sl.location.x = -w * 2 - d; fl.location.x = -w - 2 * d; sr.location.x = w + d; fr.location.x = -.01 + 2 * d
    return pose


def ball(e, x, y, z, r, m):
    k = ('ball', m.name)
    if k not in K.CACHE:
        import bmesh
        me = bpy.data.meshes.new('ball'); bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=2, radius=1); bm.to_mesh(me); bm.free(); me.materials.append(m)
        for p in me.polygons: p.use_smooth = True
        K.CACHE[k] = me
    o = bpy.data.objects.new('ball', K.CACHE[k]); K.add(o, e); o.location = (x, y, z); s = r * R.uniform(.9, 1.08); o.scale = (s, s, s * .93); return o


def clinic():
    """Single sliding: medical centre."""
    W, w = 9.4, 1.55; M['sage'] = tex('sage', 'smooth_concrete_floor', 2.0, to='#7A8883', keep=.4, rmul=.5, nor=.3); M['pale'] = plain('pale', '#C2C9C1', .7, bump=.15); shell(W, 4.9, w * 2 + .08, tex('gum', 'plastered_wall_04', 3.2, to='#8E9C92', keep=.25, nor=.5), 'sage', 7, 3.1, 'pale', holes=((2.1, 4.3, .8, 2.65), (-4.3, -2.1, .8, 2.65)))
    window(2.1, 4.3, .8, 2.65, 'alu', 2); window(-4.3, -2.1, .8, 2.65, 'alu', 2)
    bx(-2.1, 2.1, -1.5, 0, 2.95, 3.1, M['white'], .012); downlight(-.9, -.8, 2.95, 14); downlight(.9, -.8, 2.95, 14); text('MEDICAL CENTRE', 0, 0, 3.75, .36, M['navy'], .035)
    panel(-w, w, 0); leaf = panel(-.03, w + .03, -.075); header(w * 2 + .08); track(w * 2); mat_in(1.9)
    bx(-2.6, .4, 5.0, 5.6, 0, 1.08, M['oak'], .01); bx(-2.7, .5, 4.95, 5.65, 1.08, 1.12, M['white'], .006); bx(-3.6, 1.6, 6.85, 6.9, .0, 3.1, M['oak'], 0); [bx(-3.5 + i * .17, -3.42 + i * .17, 6.8, 6.85, 0, 3.1, M['oak'], .004) for i in range(30)]; text('Reception', -1.1, 4.94, .62, .2, M['navy'], .012); [bx(2.3 + i * 1.0, 3.05 + i * 1.0, 6.93, 6.97, 1.25, 2.25, M['oak'], .004) and None or bx(2.34 + i, 3.01 + i, 6.92, 6.935, 1.29, 2.21, (plain('art1', '#7E9A8C', .8), plain('art2', '#C08A4E', .8))[i], 0) for i in range(2)]
    bx(-1.7, -1.15, 5.15, 5.18, 1.16, 1.5, M['black'], .008)
    for i in range(4): model('modern_arm_chair_01', 3.55, 1.6 + i * 1.02, 0, math.pi / 2 + R.uniform(-.06, .06), .95) if i < 3 else None
    plant(-3.7, 2.0, 0, 2, 1.15); model('potted_plant_02', 3.7, 5.3, 0, 0, 1.1)
    for x in (-2.4, 0, 2.4):
        for y in (1.8, 4.2): bx(x - .6, x + .6, y - .3, y + .3, 3.085, 3.1, M['tube'], 0); area(x, y, 3.05, 1.2, .6, 52, (1, .96, .9))
    def pose(t): leaf.location.x = -.03 - t * (w - .12)
    return pose


def studio():
    """Automatic swing: design office with dark steel glazing."""
    W, w = 9.4, 1.15; shell(W, 5.6, 7.4, 'paint', 'floor', 7, 3.4, 'conc', ohead=3.0)
    d = M['dark']
    for x in (-3.7, -2.2, -w / 2 - .05, w / 2, 2.15, 3.65): bx(x, x + .05, -.05, .07, 0, 3.0, d, .003)
    bx(-3.7, 3.7, -.05, .07, 2.95, 3.0, d, .003); bx(-3.7, 3.7, -.05, .07, H + .02, H + .08, d, .003)
    for a, b in ((-3.65, -2.2), (-2.15, -w / 2 - .05), (w / 2 + .05, 2.15), (2.2, 3.65)):
        bx(a, b, -.045, .065, 0, .08, d, .003); bx(a, b, -.005, .005, .08, H + .02, M['glass'], 0); n = int((b - a) / .1)
        for i in range(n): bx(a + .03 + i * .1, a + .08 + i * .1, -.0062, -.0056, .99, 1.04, M['film'], 0)
    bx(-3.65, 3.65, -.005, .005, H + .08, 2.95, M['glass'], 0)
    h = empty('hinge', (-w / 2, 0, 0)); panel(0, w, 0, h, mat='dark', rail=.12)
    for s in (-1, 1): cyl(w - .12, s * .075, .75, 1.65, .014, M['steel'], 24, h); [cyl(w - .12, s * .045, z - .008, z + .008, .008, M['steel'], 12, h, 'Y') for z in ()]
    for z in (.9, 1.5): cyl(w - .12, 0, z - .075, z + .075, .009, M['steel'], 16, h, 'Y')
    bx(-.42, .34, -.15, -.05, H + .0, H + .115, M['alu'], .006); card(.2, -.151, H + .06, .1, .06, M['logo'])
    arm = Arm(M['alu'], .40, .44, H - .012); mat_in(1.8, -1.9, -.2); text('STUDIO 9', -2.75, 0, 3.75, .42, M['dark'], .04); downlight(-.3, -.5, 5.2, 0)
    bx(-3.2, -.2, 3.6, 4.6, .72, .76, M['oak'], .006); [bx(x, x + .05, y, y + .05, 0, .72, d, .003) for x in (-3.1, -.35) for y in (3.7, 4.45)]
    for i, x in enumerate((-2.7, -1.7, -.7)): model('dining_chair_02', x, 3.25, 0, math.pi + R.uniform(-.15, .15)); model('dining_chair_02', x, 4.95, 0, R.uniform(-.15, .15)); bx(x - .17, x + .17, 4.0, 4.23, .765, .78, M['alu'], .004)
    model('modern_wooden_cabinet', 2.4, 6.4, 0, 0, 1.0); model('mid_century_lounge_chair', 2.5, 2.6, 0, -.7); model('side_table_01', 3.3, 3.2); plant(3.4, 5.1, 0, 1, 1.3); model('ceramic_vase_01', 2.2, 6.4, .78)
    for x in (-2.6, -1.0): cyl(x, 4.1, 1.75, 1.95, .2, M['black'], 40, None, 'Z', .06); cyl(x, 4.1, 1.95, 3.4, .004, M['black'], 8); area(x, 4.1, 1.72, .3, .3, 40)
    for x in (-2.5, 0, 2.5): area(x, 2.6, 3.3, 1.6, 3.4, 130, (1, .93, .84))
    def pose(t):
        a = t * math.radians(86); h.rotation_euler.z = -a; q = .60; arm.set((-.02, -.10), (-w / 2 + math.cos(a) * q, -math.sin(a) * q - math.cos(a) * .045))
    return pose


class Arm:
    """Two-link operator arm solved in plan."""
    def __init__(s, mat, l1, l2, z): s.l1, s.l2, s.z = l1, l2, z; s.a = bx(0, l1, -.013, .013, -.008, .008, mat, .003); s.b = bx(0, l2, -.013, .013, -.008, .008, mat, .003); s.k = cyl(0, 0, -.02, .02, .016, M['black'], 20)
    def set(s, p, q):
        dx, dy = q[0] - p[0], q[1] - p[1]; d = min(math.hypot(dx, dy), s.l1 + s.l2 - .001); d = max(d, abs(s.l1 - s.l2) + .001); k = (s.l1 ** 2 - s.l2 ** 2 + d * d) / (2 * d); hh = math.sqrt(max(0, s.l1 ** 2 - k * k)); ux, uy = dx / d, dy / d
        c = [(p[0] + ux * k + sg * uy * hh, p[1] + uy * k - sg * ux * hh) for sg in (1, -1)]; j = min(c, key=lambda v: v[1])
        s.a.location = (*p, s.z); s.a.rotation_euler.z = math.atan2(j[1] - p[1], j[0] - p[0]); s.b.location = (*j, s.z - .02); s.b.rotation_euler.z = math.atan2(q[1] - j[1], q[0] - j[0]); s.k.location = (*j, s.z - .01)


def hall():
    """Operator on an existing timber door: old brick hall."""
    W, w = 9.4, 1.12; shell(W, 5.9, w + .2, 'brick', 'boards', 6.5, 3.4, holes=((-3.5, -2.0, .95, 2.9), (2.0, 3.5, .95, 2.9)), ohead=H + .1)
    for a in (-3.5, 2.0):
        window(a, a + 1.5, .95, 2.9, 'white', 2); bx(a - .12, a + 1.62, -.07, .1, .84, .95, M['conc'], .008); bx(a - .14, a + 1.64, -.03, .1, 2.9, 3.12, M['conc'], .008); bx(a + .05, a + 1.45, .09, .15, 1.9, 1.94, M['white'], .003)
    bx(-W / 2, W / 2, -.05, .05, 3.55, 3.68, M['conc'], .01); bx(-W / 2, W / 2, -.07, .05, 0, .42, M['conc'], .01) if False else None
    for s in (-1, 1): bx(s * (w / 2 + .0), s * (w / 2 + .1), -.02, .2, 0, H + .1, M['white'], .006); bx(s * (w / 2 + .1), s * (w / 2 + .34), -.04, .08, 0, H + .35, M['conc'], .01)
    bx(-w / 2 - .1, w / 2 + .1, -.02, .2, H, H + .1, M['white'], .006); bx(-w / 2 - .4, w / 2 + .4, -.09, .08, H + .1, H + .38, M['conc'], .012)
    h = empty('hinge', (-w / 2, .02, 0)); t = M['walnut']; s_ = .13
    bx(.004, s_, -.024, .024, .008, H - .004, t, .004, h); bx(w - s_, w - .004, -.024, .024, .008, H - .004, t, .004, h)
    for z0, z1 in ((.008, .24), (.98, 1.14), (H - .14, H - .004)): bx(s_, w - s_, -.024, .024, z0, z1, t, .004, h)
    bx(s_, w - s_, -.01, .01, .24, .98, t, .002, h); bx(s_ + .05, w - s_ - .05, -.02, .02, .3, .92, t, .012, h); bx(s_, w - s_, -.004, .004, 1.14, H - .14, M['glass'], 0, h); bx(w / 2 - .02, w / 2 + .02, -.02, .02, 1.14, H - .14, t, .003, h)
    bx(w - .1, w - .04, -.03, -.024, .95, 1.2, M['brass'], .003, h); cyl(w - .07, -.05, 1.06, 1.08, .011, M['brass'], 16, h, 'Y'); bx(w - .2, w - .055, -.083, -.065, 1.06, 1.08, M['brass'], .006, h); bx(.06, w - .06, -.027, -.024, .03, .2, M['brass'], .001, h)
    bx(-.40, .36, -.2, -.09, H + .115, H + .235, M['alu'], .008); card(.22, -.201, H + .175, .11, .066, M['logo']); arm = Arm(M['alu'], .40, .44, H + .06)
    bx(w / 2 + .62, w / 2 + .74, -.03, .0, .98, 1.1, M['steel'], .006); cyl(w / 2 + .68, -.032, -.004 + 1.04, 1.044, .042, M['navy'], 40, None, 'Y'); mat_in(1.5, -1.3, -.1); text('COMMUNITY HALL', 0, -.0, 4.5, .4, M['dark'], .04)
    for s in (-1, 1):
        cyl(s * 1.25, -.16, 2.0, 2.28, .07, M['black'], 32); bx(s * 1.25 - .03, s * 1.25 + .03, -.12, 0, 2.1, 2.18, M['black'], .004); l = bpy.data.lights.new('p', 'SPOT'); l.energy = 60; l.color = (1, .8, .55); l.spot_size = 1.6; l.shadow_soft_size = .05; o = K.add(bpy.data.objects.new('p', l)); o.location = (s * 1.25, -.16, 1.98)
    bx(-4.4, 4.4, 6.3, 6.35, 0, 1.1, M['oak'], .004); model('modern_arm_chair_01', 1.9, 4.8, 0, -.5); plant(2.4, 5.6, 0, .4, 1.1); model('side_table_01', .9, 5.2)
    for y in (1.8, 4.2): area(0, y, 3.3, 3, 1.6, 170, (1, .95, .88))
    bx(.15, 1.75, 6.26, 6.3, 1.35, 2.3, M['oak'], .006); [bx(.28 + (i % 4) * .36, .56 + (i % 4) * .36, 6.245, 6.262, 1.44 + (i // 4) * .42, 1.78 + (i // 4) * .42, plain(f'note{i}', c, .9), 0) for i, c in enumerate(('#E9E2CF', '#C9D3C0', '#E8C98E', '#D8DDE2', '#E9E2CF', '#D9A48C', '#F0ECE2', '#BFCBD3'))]
    for i in range(4): model('dining_chair_02', -1.6 + i * .62, 5.7, 0, math.pi)
    def pose(tt):
        a = tt * math.radians(84); h.rotation_euler.z = -a; q = .62; arm.set((-.02, -.145), (-w / 2 + math.cos(a) * q, .02 - math.sin(a) * q - math.cos(a) * .05))
    return pose


def hotel():
    """Revolving door: hotel lobby."""
    W, r = 10.6, 1.35; shell(W, 7.2, 6.6, 'stone', 'marble', 9, 3.9, 'warmwhite', ohead=3.35); b = M['brass']; z1 = H + .02
    for s in (-1, 1):
        a0, a1 = sorted((s * 3.3, s * (r + .02))); bx(a0, a1, -.005, .005, .08, 3.3, M['glass'], 0); bx(a0, a1, -.04, .04, 0, .08, b, .003); bx(a0, a1, -.04, .04, 3.3, 3.35, b, .003); bx(a0, a1, -.04, .04, z1, z1 + .05, b, .003)
        for x in (s * 3.28, s * 2.3, s * (r + .04)): bx(x - .025, x + .025, -.045, .045, 0, 3.35, b, .003)
    cyl(0, 0, z1, z1 + .3, r + .06, b, 96); bx(-r, r, -.004, .004, z1 + .3, 3.3, M['glass'], 0)
    half = math.radians(47)
    for c in (0, math.pi): arc(0, 0, r, c - half, c + half, .03, z1, .012, M['glass']); [cyl(math.cos(c + e) * r, math.sin(c + e) * r, 0, z1, .03, b, 24) for e in (-half, half)]; arc(0, 0, r - .01, c - half, c + half, 0, .06, .035, b)
    cyl(0, 0, -.01, .007, r, M['coir'], 96); rot = empty('rotor'); cyl(0, 0, 0, z1, .035, b, 32, rot)
    for i in range(4):
        e = empty('wing', (0, 0, 0), i * math.pi / 2, rot); panel(.03, r - .06, 0, e, hgt=z1 - .02, mat='brass', marks=False, rail=.14); bx(.35, r - .3, -.055, -.035, 1.0, 1.03, b, .006, e); [bx(x, x + .02, -.04, 0, 1.005, 1.025, b, .002, e) for x in (.4, r - .37)]
    bx(-3.9, 3.9, -1.9, 0, 3.55, 3.75, M['dark'], .012); bx(-3.8, 3.8, -1.85, -.02, 3.53, 3.55, M['walnut'], 0); [downlight(x, -.95, 3.53, 22) for x in (-2.8, -.95, .95, 2.8)]
    text('HOTEL MARLOW', 0, 0, 4.75, .5, b, .05); card(0, -r - .065, z1 + .15, .24, .144, M['logo'])
    bx(-2.2, 2.2, 7.0, 7.7, 0, 1.1, M['marble'], .012); bx(-4.9, 4.9, 8.8, 8.9, 0, 3.9, M['walnut'], 0); [bx(x, x + .03, 8.76, 8.8, 0, 3.9, b, 0) for x in (-3, -1.5, 0, 1.5, 3)]
    for s in (-1, 1): model('mid_century_lounge_chair', s * 3.6, 3.6, 0, s * -.9 + (0 if s > 0 else 0)); model('modern_arm_chair_01', s * 3.7, 5.4, 0, -s * 1.8); model('coffee_table_round_01', s * 2.8, 4.6); model('ceramic_vase_03', s * 2.8, 4.6, .42); plant(s * 4.5, 2.1, 0, s, 1.4)
    for x in (-1.4, 0, 1.4): cyl(x, 7.3, 2.1, 2.45, .13, M['lamp'], 32); cyl(x, 7.3, 2.45, 3.9, .004, b, 8); area(x, 7.2, 2.05, .3, .3, 30)
    for x in (-3, 0, 3):
        for y in (2.2, 5): area(x, y, 3.8, 1.8, 1.8, 120)
    def pose(t): rot.rotation_euler.z = math.radians(45) - t * math.pi / 2
    return pose


# name: (builder, x, y, rotation of the facade frame, station distance)
SIDE = {'swing': 1.75, 'existing': 1.7, 'double': -.9, 'telescopic': .6, 'single': -.5, 'revolving': .9}     # step aside so the door is seen in depth
SITE = {
    'double': (arcade, -5.4, 9.0, 0, 5.0), 'telescopic': (grocer, 5.4, 9.0, 0, 5.2),
    'single': (clinic, 10.9, 3.9, -math.pi / 2, 4.6), 'revolving': (hotel, 10.9, -6.3, -math.pi / 2, 5.2),
    'swing': (studio, -10.9, 3.9, math.pi / 2, 4.6), 'existing': (hall, -10.9, -5.7, math.pi / 2, 4.6),
}
EYE = 1.62
LIFT = {'swing': .35, 'existing': .4}       # shaded side of the courtyard: open the camera up a little, as a photographer would


def station(n):
    """Eye position in front of a door, and the point on the door it faces."""
    _, x, y, rz, d = SITE[n]; s, c = math.sin(rz), math.cos(rz); o = SIDE[n]; return (x + s * d + c * o, y - c * d + s * o, EYE), (x, y, 1.45)


def grounds():
    bx(-40, 40, -40, 30, -.3, 0, M['pave'], 0, name='ground')
    for x in (-3.6, 3.6): bx(x - .06, x + .06, -14, 8.8, -.01, .004, M['steel'], 0)
    lf = K.leaf_mat('leaf', '#3E5A2A', '#86A04A'); gr = K.leaf_mat('grass', '#4F6B34', '#9AA65C'); bark = tex('bark', 'concrete_wall_008', .7, to='#8B7B68', keep=.5, nor=1.6)
    T = [K.tree_mesh(3, 5.2, lf, bark), K.tree_mesh(8, 5.6, lf, bark)]; G = [K.grass_mesh(i, gr) for i in range(4)]
    tree = [(-4.6, -1.2, 1, .3), (4.7, .6, 1.05, 2.2), (-4.4, -8.6, 1.04, 4), (4.6, -8.2, .96, 1.1)]
    for i, (x, y, s, r) in enumerate(tree):
        q = .95; bx(x - q, x + q, y - q, y + q, 0, .5, M['conc'], .015); bx(x - q + .1, x + q - .1, y - q + .1, y + q - .1, .5, .505, M['soil'], 0); K.place(T[i % 2], x, y, .48, r, s)
        for k in range(34):
            a, b = R.uniform(-.78, .78), R.uniform(-.78, .78)
            if math.hypot(a, b) > .22: K.place(G[k % 4], x + a, y + b, .49, R.uniform(0, 6), R.uniform(.6, 1.1))
        bx(x - q, x + q, y - q - .62, y - q - .12, .40, .46, M['oak'], .008); [bx(x + u - .03, x + u + .03, y - q - .55, y - q - .19, 0, .4, M['dark'], .003) for u in (-.7, .7)]
    for x in (-7.5, -5.4 + 2.9, 5.4 - 2.9, 8.2): cyl(x, 6.1, 0, .95, .055, M['steel'], 32); cyl(x, 6.1, .95, .965, .05, M['dark'], 32)
    # opposite side of the street
    bx(-40, 40, -24, -15, -.02, .004, M['asphalt'], 0); bx(-40, 40, -15.1, -14.9, 0, .02, M['conc'], .004)
    for i, x in enumerate((-21, -7, 8, 22)):
        hh = (9.5, 12, 8.6, 11)[i]; m = M[('brick', 'render', 'stone', 'conc')[i]]; w = 13.4; bx(x - w / 2, x + w / 2, -38, -27, 0, hh, m, .02)
        for fl in range(int(hh / 3.2)):
            for k in range(5): xx = x - w / 2 + 1.1 + k * 2.45; z = .9 + fl * 3.15; bx(xx, xx + 1.5, -27.02, -26.9, z, z + 1.75, M['black'], 0); bx(xx + .05, xx + 1.45, -26.93, -26.88, z + .05, z + 1.7, M['glass'], 0); bx(xx - .08, xx + 1.58, -27, -26.8, z - .1, z, M['conc'], .006)
    for i, x in enumerate((-27, -17, -8.5, 1, 9.5, 18, 28)): K.place(T[i % 2], x, -25.4 + R.uniform(-.3, .3), 0, x, R.uniform(1.25, 1.6))
    for x in (-9.5, 9.5): model('street_lamp_01', x, -13.6, 0, 0 if x < 0 else math.pi, 1)


def build():
    materials(); poses = {}
    for n, (fn, x, y, rz, d) in SITE.items():
        K.PARENT[0] = None; f = empty(n, (x, y, 0), rz); K.PARENT[0] = f; poses[n] = fn(); poses[n](0)
    K.PARENT[0] = None
    for x, y, a, b in ((-.1, 9.0, .2, 6.4),): bx(x, x + a, y, y + 9, 0, b, M['tiles'], 0)
    for sx in (-1, 1): bx(sx * 10.7, sx * 11.4, 8.6, 20, 0, 6.2, M['conc'], 0)                       # corner returns
    for sx in (-1, 1): bx(sx * 10.9, sx * 11.2, -1.1, -.75, 0, 5.2, M['conc'], 0)
    grounds(); K.sky('kloofendal_43d_clear', 1.0, math.radians(SKY_ROT), 12); K.sun(SUN, 4.2); return poses


SUN = (.62, .74, -.78)      # travel direction: afternoon light from the front left
SKY_ROT = float(os.environ.get("SKY", 86))
