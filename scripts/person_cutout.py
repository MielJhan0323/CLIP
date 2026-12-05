"""Person cut-out + outline PNG sequence for a source range (mediapipe selfie_multiclass).
usage: person_cutout.py <video> <from_s> <dur_s> <out_dir> <model.tflite> [outline_px]
writes cut_NNN.png (RGBA person) and line_NNN.png (RGBA white outline ring) at 30 fps, source resolution."""
import sys, os, subprocess, numpy as np, cv2, mediapipe as mp
from mediapipe.tasks.python import vision, BaseOptions
vid, a, d, out, model = sys.argv[1], float(sys.argv[2]), float(sys.argv[3]), sys.argv[4], sys.argv[5]
px = int(sys.argv[6]) if len(sys.argv) > 6 else 7
os.makedirs(out, exist_ok=True)
tmp = os.path.join(out, '_frames'); os.makedirs(tmp, exist_ok=True)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(a), '-i', vid, '-t', str(d), '-r', '30', os.path.join(tmp, 'f_%03d.png')], check=True)
seg = vision.ImageSegmenter.create_from_options(vision.ImageSegmenterOptions(base_options=BaseOptions(model_asset_path=model), output_confidence_masks=True))
k = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * px + 1, 2 * px + 1))
for i, fn in enumerate(sorted(os.listdir(tmp))):
    bgr = cv2.imread(os.path.join(tmp, fn)); rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)
    r = seg.segment(mp.Image(image_format=mp.ImageFormat.SRGB, data=rgb))
    m = 1 - r.confidence_masks[0].numpy_view()  # class 0 = background
    m = cv2.GaussianBlur(m.astype(np.float32), (5, 5), 0)
    # keep the largest blob (the speaker)
    b = (m > 0.5).astype(np.uint8); n, lab, st, _ = cv2.connectedComponentsWithStats(b)
    if n > 1: keep = 1 + np.argmax(st[1:, cv2.CC_STAT_AREA]); m = m * (lab == keep)
    a8 = (np.clip(m, 0, 1) * 255).astype(np.uint8)
    cv2.imwrite(os.path.join(out, f'cut_{i:03d}.png'), np.dstack([bgr, a8]))
    ring = cv2.dilate((a8 > 127).astype(np.uint8) * 255, k)
    ring = cv2.GaussianBlur(ring, (3, 3), 0)
    white = np.full_like(bgr, 255)
    cv2.imwrite(os.path.join(out, f'line_{i:03d}.png'), np.dstack([white, ring]))
for fn in os.listdir(tmp): os.remove(os.path.join(tmp, fn))
os.rmdir(tmp); print('frames', i + 1)
