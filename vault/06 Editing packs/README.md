# Editing packs (user, 2026-12-05)

Files live in `public/packs/` (gitignored, too big for git). These are notes on what is in each one and how I rebuild it in Remotion.
Most of them are presets for After Effects (.ffx) or Alight Motion (.xml). Remotion can't load either format directly, so I read which effects each one uses and rebuild the look with CSS and SVG filters.

| Pack | Files | What it is | How I use it |
|---|---|---|---|
| CC pack (AE) — folder 1yhy5eK1… | PERFECT / QUALITY / GOLD / CLEAR / CRYSTAL / GLOW / NIGHTISH CC, zooms (slow/normal/fast/aggressive in/out), twixtor, text FX (BLOODY, ELECTRIC, FLICKER, GRADIENT, PLASMA, RED TINT GLOW), `demo.mp4` | AE presets. The CCs rely on paid plugins (Sapphire Sharpen, BCC Unsharp Mask, Magic Bullet Looks) plus Exposure and a 4-Color Gradient. | Rebuilt as the "pack CC": contrast + saturation + slight warm tint + sharpening, a vignette and a soft colour gradient overlay. Zoom presets become punch zooms (`fast zoom in` on hits, `slow zoom in` while someone talks). |
| SE Speed Edits — `se/cc.xml`, `se/text_anim.xml` | Alight Motion | CC = lift/gamma/gain, saturation/vibrance, highlights/shadows, gradient overlay, blur wipes and stretch transitions. Text = Lemon Milk Bold Italic, deep glow, letter-spacing animation, bevel and drop shadow. | Caption style: Lemon Milk Bold Italic with a coloured glow and a letter-spacing pop. |
| poori — `poori/poori.xml` | Alight Motion text presets | Lemon Milk Bold, Bold Italic and Medium; motion blur on the text, tile/shake, exposure flashes. | Text pops in with motion blur, plus exposure flashes on key words. |
| vipfx — folder 1GeThKSL… | `texts.xml`, `cc_shake_1/2.xml`, `snow_overlay.mp4`, Lemon Milk fonts, blue/green + purple/gold transitions (light-leak mp4s), IShowSpeed SFX pack (122 sounds) | Texts = edge glow, bevel, text transform. CC + shake = lift, exposure, directional blur and an oscillating shake. | Light-leak transitions (screen blend) on cuts, snow overlay (screen blend) for Christmas, shake plus directional blur on hype moments, sounds from the Speed SFX pack matched to each moment. |

Fonts copied to `public/fonts/` (LEMONMILK-Bold, LEMONMILK-BoldItalic).

## The look these packs make (matches the user's Aspire ref `2026-12-05_ref_first_purchase.mp4`)
- Full-frame 9:16 crop, cutting between the speaker and the reaction (Emma).
- Small 2-line title at the top: Lemon Milk Bold Italic, white with 1–2 key words in yellow/red and a glow.
- Captions build word by word (2 lines max, uppercase, italic), with key words in colour + glow.
- A small "*KEY PHRASE*" tag above the caption in the matching colour.
- A full-frame colour flash (green/yellow/red) on key lines, and light leaks on some cuts.
- A punch zoom into a face close-up for the big line, and snow near the end.
- The logo watermark stays small in the top corner.
