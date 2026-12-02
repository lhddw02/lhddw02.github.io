# SO-ARM project visuals

Copied unchanged from [lhddw02/so-arm_ws](https://github.com/lhddw02/so-arm_ws). The latest screenshots were reviewed and imported on 2026-12-02; the earlier forward-kinematics images remain available.

## Current SO-101 simulation scenes

Pinned to [`6b1b37b8c019c0f0f703d8e248ee6c26aa945898`](https://github.com/lhddw02/so-arm_ws/commit/6b1b37b8c019c0f0f703d8e248ee6c26aa945898), 2026-12-02, `Mount the SO-101 on the p09_014 box`.

| Local asset | Exact source | Dimensions / bytes |
| --- | --- | --- |
| `p09-gazebo-box-mount.jpg` | [`docs/simulation/p09-gazebo-box-mount.jpg`](https://raw.githubusercontent.com/lhddw02/so-arm_ws/6b1b37b8c019c0f0f703d8e248ee6c26aa945898/docs/simulation/p09-gazebo-box-mount.jpg) | 1440 × 960 / 49,965 |
| `p09-viser-box-demo-result.png` | [`docs/simulation/p09-viser-box-demo-result.png`](https://raw.githubusercontent.com/lhddw02/so-arm_ws/6b1b37b8c019c0f0f703d8e248ee6c26aa945898/docs/simulation/p09-viser-box-demo-result.png) | 1440 × 1017 / 160,104 |
| `demo-classroom-gazebo.jpg` | [`docs/simulation/demo-classroom-gazebo.jpg`](https://raw.githubusercontent.com/lhddw02/so-arm_ws/6b1b37b8c019c0f0f703d8e248ee6c26aa945898/docs/simulation/demo-classroom-gazebo.jpg) | 1000 × 750 / 29,830 |

Suggested captions:

- **Box mount:** SO-101 mounted on the box lid in the reconstructed `p09_014` scene, rendered by Gazebo with a bottle on each side.
- **Bottle demo result:** Viser displays the Gazebo-simulated arm and the first bottle after the box-mounted nudge demonstration.
- **Classroom:** The shared reconstructed classroom tabletop scene in Gazebo, containing the SO-101 and fixed props with collision geometry.

The screenshots were visually inspected and retain the source bytes without cropping, resizing, or recoloring. Their Git blob hashes, in table order, are `0779e2268a137323a68e535d88386fe6838dd118`, `612435a61e6eef61c54149f813dec990b4311884`, and `e881725290532c41565e6b3151eebe9a3a92d17d`. Use `contain` when preserving the full scene or Viser dashboard is useful. No GIF, MP4, or WebM demonstration is present in the reviewed source tree.

These images show simulation scenes. The current implementation also provides read-only SO-101 encoder streaming at 30 Hz; collision-enabled scenes use Gazebo's simulated poses and contacts in Viser. The screenshots do not establish physical bottle manipulation. See the [workspace guide](https://github.com/lhddw02/so-arm_ws/blob/6b1b37b8c019c0f0f703d8e248ee6c26aa945898/README.md), [p09_014 scene provenance](https://github.com/lhddw02/so-arm_ws/blob/6b1b37b8c019c0f0f703d8e248ee6c26aa945898/scenes/p09_014/README.md), and [classroom scene provenance](https://github.com/lhddw02/so-arm_ws/blob/6b1b37b8c019c0f0f703d8e248ee6c26aa945898/scenes/demo_classroom/README.md). The classroom scene was shared from the MeArm project and originated in an AOE reconstruction; the p09 scene is imported from a finalized AOE replay.

`LICENSE.txt` is an unchanged copy of the [source package's Apache 2.0 license](https://raw.githubusercontent.com/lhddw02/so-arm_ws/6b1b37b8c019c0f0f703d8e248ee6c26aa945898/src/so_arm_gazebo/LICENSE), Git blob `261eeb9e9f8b2b4b0d119366dda99c6fd7d35c64`. The [SO-101 model provenance](https://github.com/lhddw02/so-arm_ws/blob/6b1b37b8c019c0f0f703d8e248ee6c26aa945898/src/so_arm_gazebo/description/so101/README.md) credits TheRobotStudio's SO-ARM100 project, revision `a758567c3978dfeefe282ede0500085a48fe8f78`, and declares the included model descriptions and meshes Apache 2.0. Preserve the license with these assets.

## Earlier forward-kinematics images

Revision `06d684578997ba114c5bcf6666d7769fe090a826`, reviewed on 2026-10-22.

| Local asset | Repository source |
| --- | --- |
| `fk-dashboard.png` | [`docs/fk_dashboard.png`](https://github.com/lhddw02/so-arm_ws/blob/06d684578997ba114c5bcf6666d7769fe090a826/docs/fk_dashboard.png) |
| `fk-sliders.png` | [`docs/fk_sliders.png`](https://github.com/lhddw02/so-arm_ws/blob/06d684578997ba114c5bcf6666d7769fe090a826/docs/fk_sliders.png) |

These are repository screenshots of the forward-kinematics dashboard and joint controls. The implementation and scope are described in [FK_LEARNING.md](https://github.com/lhddw02/so-arm_ws/blob/06d684578997ba114c5bcf6666d7769fe090a826/FK_LEARNING.md) and the [workspace README](https://github.com/lhddw02/so-arm_ws/blob/06d684578997ba114c5bcf6666d7769fe090a826/README.md).

The source package declares Apache-2.0 for its implementation in `src/so_arm_gazebo/package.xml` and includes its license in `src/so_arm_gazebo/LICENSE`. The original SO100 robot geometry and joint definitions are retained by the source project. Portfolio contributions describe the simulation integration, kinematics, controls, and verification rather than the original robot design.
