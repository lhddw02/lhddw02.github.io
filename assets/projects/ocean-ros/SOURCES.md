# Ocean ROS drone landing visual

`drone-landing.gif` is copied unchanged from the Ocean ROS simulation repository:

- Project: https://github.com/lhddw02/ocean-ros-gz-sim
- Revision: `7f0443a5dbbfb240b5f294f2981f0c9b6e6ed905`
- Original file: `verification/landing-visual-update/replay-landing.gif`
- Recording date: 24 October 2026.
- Capture: actual Gazebo GUI framebuffer, 1200 by 1000 pixels, 82 frames, approximately 38.47 seconds.

The clip shows the connected drone model, the live downward-camera AprilTag panel, a world reset, and a fresh camera-guided landing on the floating station. The replay action starts another simulated flight; it is not playback of recorded poses. The landing outer loop uses rendered images, and Gazebo supplies the built-in multicopter velocity and attitude inner loop. This is a simulation demonstration.

Project copy is grounded in `README.md`, `LANDING.md`, and `verification/landing-visual-update/` at the revision above. The copied GIF has SHA-256 `64d08faeb7264f6f7fbd62e064132618fb82f5fdfa3b774ef1d06789a5d5b78c`.

Wave simulation and included ocean material assets originate from [ASV Wave Sim](https://github.com/srmainwaring/asv_wave_sim), pinned by the simulation project to `ca8629df4e191235753dfae92ef725d30b923364`. Upstream GPL-3.0 and third-party notices are retained alongside this recording as `ASV-WAVE-SIM-LICENSE.txt` and `ASV-WAVE-SIM-THIRD-PARTY.txt`. This portfolio copies the recorded visual, without copying simulator code, textures, or meshes.
