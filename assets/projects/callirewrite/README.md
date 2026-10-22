# CalliRewrite reimplementation visuals

Downloaded on 2026-10-22 from [lhddw02/CalliRewrite_Re](https://github.com/lhddw02/CalliRewrite_Re), pinned to commit [`645d14d4a0cdaa661d289f513d638bebc2a71661`](https://github.com/lhddw02/CalliRewrite_Re/commit/645d14d4a0cdaa661d289f513d638bebc2a71661) (2026-10-20, author `lhddw02`, message `first reimplement`). These are unchanged source files, not newly generated portfolio illustrations.

## Files and attribution

| Local file | Source | What it shows |
| --- | --- | --- |
| `panda-simulation.png` | [`panda_calligraphy/docs/expected_simulation.png`](https://raw.githubusercontent.com/lhddw02/CalliRewrite_Re/645d14d4a0cdaa661d289f513d638bebc2a71661/panda_calligraphy/docs/expected_simulation.png) | Static visualization from the added Panda viewer's URDF, FK/IK, deformable brush-contact and canvas functions. It shows the Panda pose, actual canvas output from the built-in `yi` path, and a computed tuft-contact sample. |
| `upstream-teaser.png` | [`demo/teaser.png`](https://raw.githubusercontent.com/lhddw02/CalliRewrite_Re/645d14d4a0cdaa661d289f513d638bebc2a71661/demo/teaser.png) | The original CalliRewrite method overview, inherited from upstream. Credit Yuxuan Luo, Zekun Wu and Zhouhui Lian, CalliRewrite (ICRA 2024). This is research context, not evidence that the portfolio author invented the method or produced its hardware results. |
| `LICENSE.txt` | [Repository MIT license](https://raw.githubusercontent.com/lhddw02/CalliRewrite_Re/645d14d4a0cdaa661d289f513d638bebc2a71661/LICENSE) | The unmodified MIT notice, copyright (c) 2024 Yuxuan Luo. Retain it with these assets. |

The Panda image is a generated static visualization from the source repository, **not a browser screenshot, hardware measurement, or trained-policy result**. Its source documentation describes a deterministic replay of hand-written waypoints. The interactive viewer does not load the pretrained extraction checkpoints or a trained SAC policy. See the [Panda viewer README](https://github.com/lhddw02/CalliRewrite_Re/blob/645d14d4a0cdaa661d289f513d638bebc2a71661/panda_calligraphy/README.md) and [figure provenance](https://github.com/lhddw02/CalliRewrite_Re/blob/645d14d4a0cdaa661d289f513d638bebc2a71661/panda_calligraphy/docs/README.md).

The original method and paper belong to the upstream authors:

- [Upstream code: LoYuXr/CalliRewrite](https://github.com/LoYuXr/CalliRewrite)
- [Original project page](https://luoprojectpage.github.io/callirewrite/)
- [CalliRewrite paper](https://arxiv.org/abs/2405.15776)

Both PNGs are under 500 KB and were retained at their original dimensions to preserve the labels. Use `imageFit: 'contain'` and a full-size image link where possible; cropping hides useful figure content.
