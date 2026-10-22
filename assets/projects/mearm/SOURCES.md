# MeArm portfolio visuals

These existing project visuals were copied unchanged from [lhddw02/MeArm](https://github.com/lhddw02/MeArm), revision `f7220caf60915a62a17f11d964fcdeaeaf0ed38b` (2026-10-20).

| Local file | Original source | Description |
| --- | --- | --- |
| `preview.png` | [docs/preview.png](https://github.com/lhddw02/MeArm/blob/f7220caf60915a62a17f11d964fcdeaeaf0ed38b/docs/preview.png) | MeArm Classic V1 articulated model rendered in MuJoCo. |
| `cube_scene.png` | [docs/cube_scene.png](https://github.com/lhddw02/MeArm/blob/f7220caf60915a62a17f11d964fcdeaeaf0ed38b/docs/cube_scene.png) | The simulated arm and four colored cubes on a tabletop. |
| `pick_place.gif` | [docs/pick_place.gif](https://github.com/lhddw02/MeArm/blob/f7220caf60915a62a17f11d964fcdeaeaf0ed38b/docs/pick_place.gif) | Recorded contact-based cube pick-and-place simulation; the repository notes that this clip is sped up. |

The MeArm hardware design is credited to MeArm / Ben Gray / phenoptix. The adapted community assembly comes from [Jakub Sikora's MeArm ROS model](https://github.com/kubasikora/mearm_model). This portfolio presents the simulation and software integration work, not an original invention of the physical arm.

The repository's original `LICENSE` and `THIRD_PARTY.md` are retained beside these images as `LICENSE.txt` and `THIRD_PARTY.md`. Its MIT grant covers new code and documentation and does not override upstream hardware or mesh terms. The source repository records an unresolved upstream mesh-license question; no CAD or mesh files are copied into this portfolio.

## Evidence for project copy

- [Project README](https://github.com/lhddw02/MeArm/blob/f7220caf60915a62a17f11d964fcdeaeaf0ed38b/README.md): supported models, four controls, passive linkage, cube scene, Arduino bridge, source attribution and validation limits.
- [Joint and Cartesian controller](https://github.com/lhddw02/MeArm/blob/f7220caf60915a62a17f11d964fcdeaeaf0ed38b/scripts/arm_control.py): independent forward kinematics, two geometric inverse-kinematics solutions, closest valid branch and actuator-limit checks. It explicitly is not a collision-aware path planner.
- [Recorded pick-and-place results](https://github.com/lhddw02/MeArm/blob/f7220caf60915a62a17f11d964fcdeaeaf0ed38b/docs/pick_place_validation.json): simulated physical contact/friction, without object pose edits or temporary attachments.
- [Hardware-sync validation](https://github.com/lhddw02/MeArm/blob/f7220caf60915a62a17f11d964fcdeaeaf0ed38b/docs/hardware_sync_validation.json): recorded tests, headless dry runs and firmware compilation; no physical calibration or real-arm execution.
- [Gazebo validation](https://github.com/lhddw02/MeArm/blob/f7220caf60915a62a17f11d964fcdeaeaf0ed38b/docs/gazebo_validation.json): structural checks; Gazebo runtime was not run.

Latest repository commit at review: [f7220ca — added images](https://github.com/lhddw02/MeArm/commit/f7220caf60915a62a17f11d964fcdeaeaf0ed38b), authored by `lhddw02` on 2026-10-20. The preceding initial code commit is also authored by `lhddw02`; file history alone does not establish sole authorship of the upstream physical design.
