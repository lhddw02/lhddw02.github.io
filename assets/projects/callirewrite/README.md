# CalliRewrite project visuals

The December 2 update adds the presentation cover, Viser screenshots, RoboFab comparison, and 30-second demonstration from [lhddw02/CalliRewrite_Re](https://github.com/lhddw02/CalliRewrite_Re).

## Current project media (2026-12-02)

The images and the supplied MP4 match the files at [revision `2255d9a4`](https://github.com/lhddw02/CalliRewrite_Re/tree/2255d9a48a533dc5cfceb6ae628fc64ecc031a9c).

| Local file | Exact pinned source | What it shows |
| --- | --- | --- |
| `viser-final-scene.png` | [`panda_calligraphy/presentation/CalliRewrite_Panda_Viser_demo_v2.png`](https://raw.githubusercontent.com/lhddw02/CalliRewrite_Re/2255d9a48a533dc5cfceb6ae628fc64ecc031a9c/panda_calligraphy/presentation/CalliRewrite_Panda_Viser_demo_v2.png) | A presentation composite for dataset image 0, 昨 (yesterday): a Viser Panda scene beside input and native brush-output panels. It labels 10 stroke groups and 400 recorded contact samples. This is a labelled composite, not a single synchronized screenshot. |
| `viser-refined-replay.jpg` | [`panda_calligraphy/docs/callirewrite_refined_viser.jpg`](https://raw.githubusercontent.com/lhddw02/CalliRewrite_Re/2255d9a48a533dc5cfceb6ae628fc64ecc031a9c/panda_calligraphy/docs/callirewrite_refined_viser.jpg) | A completed Viser refined-replay screenshot for the separate dataset image 6, with 20 stroke groups. It shows the Panda and paper beside playback controls, the input glyph, and native source reconstruction. This is not the 昨 example used in the supplied video; the visible playback-speed setting is 4. |
| `viser-ink-controls.jpg` | [`panda_calligraphy/presentation/Viser_ink_controls_v2.png`](https://raw.githubusercontent.com/lhddw02/CalliRewrite_Re/2255d9a48a533dc5cfceb6ae628fc64ecc031a9c/panda_calligraphy/presentation/Viser_ink_controls_v2.png) | A Viser Ink studio screenshot showing color, opacity, ink level, paper absorbency/bleed and footprint-scale controls. The visible interface explicitly identifies this mode as an artistic preview, not a verification result; bleed is a soft raster halo rather than fluid simulation. The source file contains JPEG bytes despite its `.png` suffix; only the local extension was corrected, without changing the bytes. |
| `robofab-reference-comparison.png` | [`experiment/robofab/reference_comparison.png`](https://raw.githubusercontent.com/lhddw02/CalliRewrite_Re/2255d9a48a533dc5cfceb6ae628fc64ecc031a9c/experiment/robofab/reference_comparison.png) | Seven KanjiVG stroke-centerline references at left (永, 一, 人, 春, 江, 月, 夜), with their simulated inverse-kinematics and brush output at right. This is an archived RoboFab drawing comparison, not a CalliRewrite target-overlap benchmark or real-robot measurement. |
| `viser-demo-30s.mp4` | [`experiment/CalliRewrite_Panda_Viser_demo_30s.mp4`](https://raw.githubusercontent.com/lhddw02/CalliRewrite_Re/2255d9a48a533dc5cfceb6ae628fc64ecc031a9c/experiment/CalliRewrite_Panda_Viser_demo_30s.mp4) | An accelerated, silent demonstration of the Panda replaying the refined trajectory for 昨 (dataset image 0), followed by Ink studio controls, deformable brush and finished-ink previews. On-screen 1× and timing labels refer to the longer original recording, not the speed of this accelerated clip. |

The supplied MP4 is a silent **1920 × 1080** AVC/H.264 recording with a duration of **30.534 seconds**. The presentation cover for 昨 also serves as its poster image.

| Local file | Git blob hash |
| --- | --- |
| `viser-final-scene.png` | `0a9d2624c71093cc46f56cb25760da73bfc0a340` |
| `viser-refined-replay.jpg` | `36fb32b01b6ea5fe2f2aeff13e0b25cb820a575e` |
| `viser-ink-controls.jpg` | `f07583f5d24b4ccc9bf10e3871b4bf363641ee14` |
| `robofab-reference-comparison.png` | `993735d448d1b6489c7ddfb9cdc062e206812c36` |
| `viser-demo-30s.mp4` | `10f88e80b8d24252dda4237e7554b526f5ab7e79` |

All five copied files match the pinned repository Git blobs. For the exact clip description and drawing-test attribution, see the source [experiment README](https://github.com/lhddw02/CalliRewrite_Re/blob/2255d9a48a533dc5cfceb6ae628fc64ecc031a9c/experiment/README.md).

### KanjiVG attribution for the RoboFab comparison

The KanjiVG-derived portions use resampled and transformed [KanjiVG](https://kanjivg.tagaini.net/) stroke data by **Ulrich Apel and KanjiVG contributors**, release **r20260714**, distributed under [Creative Commons Attribution-ShareAlike 3.0](https://creativecommons.org/licenses/by-sa/3.0/). The portfolio copy of `reference_comparison.png` is unchanged from the source repository. The archived RoboFab evidence is credited by the source to [BelugaRex/CalliRewrite_Re, commit `0d33d2b`](https://github.com/BelugaRex/CalliRewrite_Re/tree/0d33d2ba68261c7a8a8d24f7afa19bff8eab85cb/robofab_sim/evidence). Preserve these credits and share-alike terms for the KanjiVG-derived portions.

The upstream CalliRewrite method and inherited assets remain credited to Yuxuan Luo, Zekun Wu and Zhouhui Lian. Keep the retained repository `LICENSE.txt`; it does not replace the KanjiVG attribution and CC BY-SA terms above.

## Earlier overview and Viser recording (2026-10-26)

Pinned to commit [`bf0574962410c7d87b1672fb0d291e223fee9260`](https://github.com/lhddw02/CalliRewrite_Re/commit/bf0574962410c7d87b1672fb0d291e223fee9260) (2026-10-26, author `lhddw02`, message `updated visuals`). New local filenames preserve the earlier assets and distinguish this revision.

| Local file | Exact source | What it shows |
| --- | --- | --- |
| `panda-overview-2026-10-26.png` | [`panda_calligraphy/docs/expected_simulation.png`](https://raw.githubusercontent.com/lhddw02/CalliRewrite_Re/bf0574962410c7d87b1672fb0d291e223fee9260/panda_calligraphy/docs/expected_simulation.png) | Updated component overview: an actual Viser arm/table capture, a completed computed `yi` canvas rotated 90 degrees counterclockwise and labelled in Panda-base coordinates, and computed brush-contact detail. The panels show separate moments; this is a labelled composite, not one synchronized screenshot. |
| `viser-yi-writing-2026-10-26.gif` | [`panda_calligraphy/docs/viser_yi_drawing.gif`](https://raw.githubusercontent.com/lhddw02/CalliRewrite_Re/bf0574962410c7d87b1672fb0d291e223fee9260/panda_calligraphy/docs/viser_yi_drawing.gif) | An actual recording of the running Viser browser viewport, showing the scripted 一 (`yi`) trajectory from approach through contact, sweep and lift. It is a simulator demonstration, not a hardware or learned-policy result. |

The overview is **2700 × 1140 pixels**, **495,840 bytes**. The unchanged GIF is **600 × 600 pixels**, **133 frames**, **19.01 seconds**, **2,346,687 bytes**, and repeats indefinitely (GIF loop value 0). The original simulation run had **Writing Speed = 0.2** and **Loop Playback off**; repeating the GIF does not mean the simulator was looping. First, middle and final GIF frames were inspected to confirm approach, writing and lift.

The source [viewer guide](https://github.com/lhddw02/CalliRewrite_Re/blob/bf0574962410c7d87b1672fb0d291e223fee9260/panda_calligraphy/README.md), [media provenance](https://github.com/lhddw02/CalliRewrite_Re/blob/bf0574962410c7d87b1672fb0d291e223fee9260/panda_calligraphy/docs/README.md), [capture metadata](https://github.com/lhddw02/CalliRewrite_Re/blob/bf0574962410c7d87b1672fb0d291e223fee9260/panda_calligraphy/docs/viser_yi_capture.json), and [overview metadata](https://github.com/lhddw02/CalliRewrite_Re/blob/bf0574962410c7d87b1672fb0d291e223fee9260/panda_calligraphy/docs/overview_components.json) distinguish captured browser media from computed views. The horizontal canvas presentation changes the view only; it does not change the simulated trajectory. Contact forces are model estimates, not calibrated measurements.

Both files match the source Git blob hashes: overview `0e5f6e3b4338f3c6244149da00c219d925229528`, GIF `7ace247046cfc1d6b5e8b22509665ef3dda70f1a`. No image transformations or GIF re-encoding were applied. Keep the retained `LICENSE.txt` with these assets.

## Earlier imports (2026-10-22)

Pinned to commit [`645d14d4a0cdaa661d289f513d638bebc2a71661`](https://github.com/lhddw02/CalliRewrite_Re/commit/645d14d4a0cdaa661d289f513d638bebc2a71661) (2026-10-20, author `lhddw02`, message `first reimplement`).

| Local file | Source | What it shows |
| --- | --- | --- |
| `panda-simulation.png` | [`panda_calligraphy/docs/expected_simulation.png`](https://raw.githubusercontent.com/lhddw02/CalliRewrite_Re/645d14d4a0cdaa661d289f513d638bebc2a71661/panda_calligraphy/docs/expected_simulation.png) | Static visualization from the added Panda viewer's URDF, FK/IK, deformable brush-contact and canvas functions. It shows the Panda pose, actual canvas output from the built-in `yi` path, and a computed tuft-contact sample. |
| `upstream-teaser.png` | [`demo/teaser.png`](https://raw.githubusercontent.com/lhddw02/CalliRewrite_Re/645d14d4a0cdaa661d289f513d638bebc2a71661/demo/teaser.png) | The original CalliRewrite method overview, inherited from upstream. Credit Yuxuan Luo, Zekun Wu and Zhouhui Lian, CalliRewrite (ICRA 2024). This is research context, not evidence that the portfolio author invented the method or produced its hardware results. |
| `LICENSE.txt` | [Repository MIT license](https://raw.githubusercontent.com/lhddw02/CalliRewrite_Re/645d14d4a0cdaa661d289f513d638bebc2a71661/LICENSE) | The unmodified MIT notice, copyright (c) 2024 Yuxuan Luo. Retain it with these assets. |

The earlier `panda-simulation.png` is a generated static visualization from the source repository, **not a browser screenshot, hardware measurement, or trained-policy result**. Its source documentation describes a deterministic replay of hand-written waypoints. The interactive viewer does not load the pretrained extraction checkpoints or a trained SAC policy. See the [Panda viewer README](https://github.com/lhddw02/CalliRewrite_Re/blob/645d14d4a0cdaa661d289f513d638bebc2a71661/panda_calligraphy/README.md) and [figure provenance](https://github.com/lhddw02/CalliRewrite_Re/blob/645d14d4a0cdaa661d289f513d638bebc2a71661/panda_calligraphy/docs/README.md).

The original method and paper belong to the upstream authors:

- [Upstream code: LoYuXr/CalliRewrite](https://github.com/LoYuXr/CalliRewrite)
- [Original project page](https://luoprojectpage.github.io/callirewrite/)
- [CalliRewrite paper](https://arxiv.org/abs/2405.15776)

The two earlier PNGs are under 500 KB and were retained at their original dimensions to preserve the labels. Use `imageFit: 'contain'` and a full-size image link where possible for the overview figures; cropping hides useful content.
