"""Baut die Website.
index.html  – Seite + kleiner Lader
game.js     – Spiel (Welt, Geschichte, Oberfläche, Spanisch + Deutsch eingebaut)
lang/xx.js  – je Sprache: Wörter, Geschichte, Sätze, Schilder (nur die gewählten werden geladen)
"""
import os, sys, json, subprocess, hashlib, shutil
D = os.path.dirname(os.path.abspath(__file__))
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(D, '..', 'index.html')
ROOT = os.path.dirname(os.path.abspath(OUT))
rd = lambda f: open(os.path.join(D, f), encoding='utf8').read()

LANGFILES = ['lang_words.js', 'lang_words2.js', 'lang_alias.js', 'lang_story.js', 'lang_story2.js', 'lang_ui2.js'] + \
    sorted(f for f in os.listdir(D) if f.startswith('lang_x_')) + ['lang_cl.js', 'lang_cl2.js']
TABLES = ['W', 'TXD', 'TXR', 'TPH2', 'SIGNS2', 'WALIAS']
CORE = ['es', 'de']          # klein, immer eingebaut

# Sprachdaten mit node auswerten und je Sprache aufteilen
js = '\n'.join(rd(f) for f in LANGFILES) + '\nconst R={' + ','.join(f'{t}:typeof {t}!=="undefined"?{t}:{{}}' for t in TABLES) + '};process.stdout.write(JSON.stringify(R))'
R = json.loads(subprocess.run(['node', '-'], input=js, capture_output=True, text=True, check=True, cwd=D).stdout)
langs = sorted({l for t in TABLES for l in R[t]})
core = {t: {l: R[t][l] for l in CORE if l in R[t]} for t in TABLES}
coreJs = '// Sprachdaten: Kern (es, de) + nachgeladene Pakete aus lang/xx.js (window.LP)\n' + \
    ''.join(f'const {t}={json.dumps(core[t], ensure_ascii=False, separators=(",", ":"))};\n' for t in TABLES) + \
    'if(window.LP)for(const l in LP){const p=LP[l];' + ''.join(f'if(p.{t})({t})[l]=p.{t};' for t in TABLES) + '}\n'

os.makedirs(os.path.join(ROOT, 'lang'), exist_ok=True)
ver = {}
for l in langs:
    if l in CORE: continue
    p = {t: R[t][l] for t in TABLES if l in R[t]}
    body = '(window.LP=window.LP||{})[' + json.dumps(l) + ']=' + json.dumps(p, ensure_ascii=False, separators=(',', ':')) + ';\n'
    open(os.path.join(ROOT, 'lang', l + '.js'), 'w', encoding='utf8').write(body)
    ver[l] = hashlib.md5(body.encode()).hexdigest()[:8]

game = '\n'.join(rd(f) for f in ['data.js', 'models.js', 'world.js', 'world2.js', 'world3.js', 'story3.js', 'world4.js', 'story2.js', 'story.js',
                                   'lang_ui.js', 'lang_ui3.js']) + '\n' + coreJs + '\n'.join(rd(f) for f in ['i18n.js', 'engine.js', 'ui.js', 'actions.js'])
open(os.path.join(ROOT, 'game.js'), 'w', encoding='utf8').write(game)
gv = hashlib.md5(game.encode()).hexdigest()[:8]

# Lader: dieselbe Sprachwahl wie i18n.js, dann Pakete + Spiel in fester Reihenfolge laden
loader = rd('loader.js').replace('__VER__', json.dumps(ver)).replace('__GV__', gv)
t = rd('template.html').replace('<script>\n/*__GAME__*/\n</script>', '<script>\n' + loader + '\n</script>')
open(OUT, 'w', encoding='utf8').write(t)
print('index', len(t), 'game', len(game), 'packs', len(ver))
