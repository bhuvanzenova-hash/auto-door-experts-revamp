"""Turns finished renders into the theme's web images. Usage: pack.py <renders dir> [hero] [tour] [court]"""
import json, os, subprocess, sys, glob
from concurrent.futures import ThreadPoolExecutor
F = os.path.expanduser('~/.local/tools/bin/ffmpeg'); R = os.path.abspath(sys.argv[1]); want = sys.argv[2:]
T = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../wordpress/autodoor/assets')
def ff(*a): subprocess.run([F, '-nostdin', '-y', '-loglevel', 'error', *map(str, a)], check=True, stdin=subprocess.DEVNULL)
def webp(src, dst, w, q=80, flt='', sharp=.3):
    os.makedirs(os.path.dirname(dst), exist_ok=True); ff('-i', src, '-vf', f"{flt}scale='min({w},iw)':-2:flags=lanczos,cas={sharp}", '-c:v', 'libwebp', '-quality', q, '-compression_level', 6, '-preset', 'photo', '-frames:v', 1, dst)
def film(src, name, crf):                                     # a seamless loop: open, closes, waits, opens, waits
    d = f'{R}/{src}'; m = json.load(open(f'{d}/meta.json')); fr = [35] * 50 + list(range(35, -1, -1)) + [0] * 32 + list(range(36)); lst = f'{d}/list.txt'
    open(lst, 'w').write(''.join(f"file '{i:02d}.png'\nduration 0.0333333\n" for i in fr) + "file '35.png'\n")
    ff('-loop', 1, '-framerate', 30, '-i', f'{d}/plate.png', '-f', 'concat', '-safe', 0, '-i', lst, '-filter_complex', f"[0][1]overlay={m['x']}:{m['y']}:shortest=1,cas=.3,format=yuv420p", '-r', 30, '-t', len(fr) / 30, '-c:v', 'libx264', '-crf', crf, '-preset', 'slower', '-g', 300, '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-movflags', '+faststart', '-an', f'{T}/hero/{name}.mp4')
jobs = []; J = lambda *a, **k: jobs.append((a, k))
if 'hero' in want:
    for w in (1280, 1920, 3000): J(f'{R}/hero.png', f'{T}/hero/hero-{w}.webp', w, 78)
    J(f'{R}/hero-m.png', f'{T}/hero/hero-m.webp', 1200, 78)
    film('heroseq', 'hero', 21); film('mobseq', 'hero-m', 23)
if 'tour' in want:
    P = f'{R}/pano' if os.path.isdir(f'{R}/pano') and glob.glob(f'{R}/pano/*.png') else R; S = f'{R}/seq' if os.path.isdir(f'{R}/seq') and glob.glob(f'{R}/seq/*/29.png') else R
    for n in ('centre', 'double', 'telescopic', 'single', 'swing', 'existing', 'revolving'):
        if os.path.exists(f'{P}/{n}.png'):
            for s, w, q in (('s', 1536, 60), ('m', 5120, 74), ('l', 8192, 76)): J(f'{P}/{n}.png', f'{T}/tour/pano/{n}-{s}.webp', w, q)
        fr = sorted(glob.glob(f'{S}/{n}/[0-9][0-9].png'))
        if n != 'centre' and fr:
            for i in range(30): J(fr[i] if len(fr) == 30 else fr[(i * len(fr) // 30) if n == 'revolving' else round(i * (len(fr) - 1) / 29)], f'{T}/tour/seq/{n}/{i:02d}.webp', 1200, 76)
        for t in (0, 1):
            if os.path.exists(f'{R}/plates/{n}-{t}.png'):
                for s, w, q in (('m', 1600, 78), ('l', 3200, 78)): J(f'{R}/plates/{n}-{t}.png', f'{T}/tour/plate/{n}-{t}-{s}.webp', w, q)
if 'court' in want:
    for w, q in ((900, 76), (2000, 78), (3200, 78)): J(f'{R}/court.png', f'{T}/tour/courtyard-{w}.webp', w, q)
with ThreadPoolExecutor(6) as ex: list(ex.map(lambda j: webp(*j[0], **j[1]), jobs))
print(len(jobs), 'images'); subprocess.run(f'du -sh {T!r}/hero {T!r}/tour/*', shell=True)
