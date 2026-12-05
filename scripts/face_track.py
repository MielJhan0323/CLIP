# face_track.py <video> <from> <to> -> JSON [[t, cx, cy, fh]] per shot (normalized), shots split on scene cuts
import cv2, json, sys, statistics as st
v, a, b = sys.argv[1], float(sys.argv[2]), float(sys.argv[3])
cap = cv2.VideoCapture(v); fps = cap.get(cv2.CAP_PROP_FPS)
cas = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_frontalface_default.xml')
prof = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_profileface.xml')
cap.set(cv2.CAP_PROP_POS_MSEC, a * 1000)
shots, prev, cur, n = [], None, None, 0
while True:
    ok, fr = cap.read()
    t = cap.get(cv2.CAP_PROP_POS_MSEC) / 1000
    if not ok or t > b: break
    n += 1
    sm = cv2.resize(fr, (320, 180)); g = cv2.cvtColor(sm, cv2.COLOR_BGR2GRAY)
    h = cv2.calcHist([g], [0], None, [32], [0, 256]); h = cv2.normalize(h, h)
    if prev is None or cv2.compareHist(prev, h, cv2.HISTCMP_CORREL) < 0.80:
        cur = {'t': round(t, 2), 'f': []}; shots.append(cur)
    prev = h
    if n % 4: continue
    gg = cv2.cvtColor(cv2.resize(fr, (960, 540)), cv2.COLOR_BGR2GRAY)
    fs = list(cas.detectMultiScale(gg, 1.1, 6, minSize=(60, 60))) or list(prof.detectMultiScale(gg, 1.1, 5, minSize=(60, 60))) \
        or [(960 - x - w, y, w, hh) for x, y, w, hh in prof.detectMultiScale(cv2.flip(gg, 1), 1.1, 5, minSize=(60, 60))]
    if len(fs): x, y, w, hh = max(fs, key=lambda r: r[2]); cur['f'].append(((x + w / 2) / 960, (y + hh / 2) / 540, hh / 540))
out = []
for s in shots:
    if s['f']: out.append([s['t'], round(st.median(f[0] for f in s['f']), 3), round(st.median(f[1] for f in s['f']), 3), round(st.median(f[2] for f in s['f']), 3)])
    else: out.append([s['t'], None, None, None])
print(json.dumps(out))
