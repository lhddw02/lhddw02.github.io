// Edit this file to maintain the portfolio. Each project records source-backed
// update dates and visual attribution.
window.PORTFOLIO_DATA = {
  profile: {
    name: 'LIU Haodong',
    initials: 'LH',
    role: 'Year 2 ECE MPhil student from HKUST',
    intro: 'A space to share my research, robotics projects, and the progress behind them.',
    about: 'I’m a Year 2 Postgraduate MPhil ECE student from HKUST. My research interests are robotics, digital twins and imitation learning. I am now exploring the potential of robotics with LLMs and the ability to imitate human motion.',
    focus: [
      { label: 'Research', detail: 'robotics, digital twins and imitation learning.' },
      { label: 'Robotics', detail: 'Describe the robotics topics that interest you.' },
      { label: 'Learning', detail: 'Share one area you are currently developing.' }
    ],
    github: 'https://github.com/lhddw02',
    email: 'lhddw02@gmail.com',
    location: 'HKSAR',
    availability: ''
  },
  projects: [
    {
      id: 'callirewrite',
      name: 'CalliRewrite · Panda Calligraphy',
      category: 'Research reimplementation',
      description: 'A robotic calligraphy simulation on a Franka Panda. The ISDN5240 team built an automatic writing pipeline from KanjiVG strokes and evaluated replay of image-derived CalliRewrite trajectories in the same Viser workspace.',
      stack: ['Python', 'Viser', 'KanjiVG', 'NumPy', 'Pillow', 'URDF'],
      status: 'Finished',
      repo: 'https://github.com/lhddw02/CalliRewrite_Re',
      featured: true,
      visual: 'signal',
      image: 'assets/projects/callirewrite/viser-final-scene.png',
      imageAlt: 'Final Viser demo preview with the simulated Franka Panda and its calligraphy workspace',
      imageFit: 'contain',
      context: 'ISDN5240 group project. RoboFab generates writing motion from ordered KanjiVG strokes. The CalliRewrite pilot replays coarse and refined trajectories exported by the published image-based method. Both use a simulated Panda and virtual Xuan paper.',
      features: [
        'Ordered KanjiVG strokes become pressure profiles and robot waypoints for brush contact, writing, lift, and travel.',
        'Damped least-squares inverse kinematics holds the brush upright. A deformable brush model renders ink on virtual Xuan paper.',
        'Viser replays native CalliRewrite exports and offers Ink Studio controls for exploring the rendered brush and ink.'
      ],
      contributions: [
        'Built the Panda simulation and brush visualization in Viser, connecting robot motion with the accumulating ink.',
        'The team developed and verified the structured RoboFab pipeline across ten simulation runs on seven characters. Repeated runs produced identical canvases.',
        'The team integrated upstream CalliRewrite exports and evaluated native replay fidelity and refinement on two glyphs.'
      ],
      links: [
        {label: 'Viewer guide', url: 'https://github.com/lhddw02/CalliRewrite_Re/blob/main/panda_calligraphy/README.md'},
        {label: 'Experiment results', url: 'https://github.com/lhddw02/CalliRewrite_Re/tree/2255d9a48a533dc5cfceb6ae628fc64ecc031a9c/experiment'},
        {label: 'Original research', url: 'https://github.com/LoYuXr/CalliRewrite'}
      ],
      gallery: [
        {
          type: 'video',
          src: 'assets/projects/callirewrite/viser-demo-30s.mp4',
          poster: 'assets/projects/callirewrite/viser-final-scene.png',
          alt: '30-second Viser demo of the Panda tracing 昨, with brush close-ups and Ink Studio controls',
          caption: '30-second Viser demo of refined trajectory replay for 昨, with brush close-ups, Ink Studio controls, and completed writing. The clip is sped up. The preview slide describes the original recording at 1× speed.',
          source: 'https://github.com/lhddw02/CalliRewrite_Re/blob/2255d9a48a533dc5cfceb6ae628fc64ecc031a9c/experiment/CalliRewrite_Panda_Viser_demo_30s.mp4'
        },
        {
          src: 'assets/projects/callirewrite/viser-refined-replay.jpg',
          alt: 'Viser screenshot showing the Panda and completed output of a separate 20-stroke-group refined replay',
          caption: 'The second refined replay in Viser, with the simulated Panda alongside the input glyph and its reconstruction.',
          source: 'https://github.com/lhddw02/CalliRewrite_Re/blob/2255d9a48a533dc5cfceb6ae628fc64ecc031a9c/panda_calligraphy/docs/callirewrite_refined_viser.jpg'
        },
        {
          src: 'assets/projects/callirewrite/viser-ink-controls.jpg',
          alt: 'Viser control panel with replay options and brush, ink, and paper settings',
          caption: 'Viser replay and Ink Studio controls. The appearance settings are used to explore the rendered output.',
          source: 'https://github.com/lhddw02/CalliRewrite_Re/blob/2255d9a48a533dc5cfceb6ae628fc64ecc031a9c/panda_calligraphy/presentation/Viser_ink_controls_v2.png'
        },
        {
          src: 'assets/projects/callirewrite/robofab-reference-comparison.png',
          alt: 'Side-by-side comparisons of KanjiVG reference strokes and simulated writing for seven characters',
          caption: 'RoboFab results for seven characters. Reference strokes are from KanjiVG by Ulrich Apel and contributors (CC BY-SA 3.0).',
          source: 'https://github.com/lhddw02/CalliRewrite_Re/blob/2255d9a48a533dc5cfceb6ae628fc64ecc031a9c/experiment/robofab/reference_comparison.png'
        },
        {
          src: 'assets/projects/callirewrite/viser-yi-writing-2026-10-26.gif',
          alt: 'Continuous Viser simulation recording of the Franka Panda writing the Chinese character yi, 一',
          caption: 'Earlier prototype recording of scripted 一 (yi), showing the approach, contact, sweep, and lift.',
          source: 'https://github.com/lhddw02/CalliRewrite_Re/blob/bf0574962410c7d87b1672fb0d291e223fee9260/panda_calligraphy/docs/viser_yi_drawing.gif'
        }
      ],
      attribution: 'Group project by CHAN Ho, LIU Haodong, YANG Shi Long, and ZHANG Hanwen. Original CalliRewrite method by Yuxuan Luo, Zekun Wu, and Zhouhui Lian (ICRA 2024). RoboFab uses KanjiVG stroke data. The results shown here come from simulation.',
      updates: [
        {
          date: '2026-12-01',
          title: 'Project completed',
          description: 'Wrapped up the ISDN5240 project and documented the RoboFab verification runs and the CalliRewrite replay pilot in the final report.',
          source: 'https://github.com/lhddw02/CalliRewrite_Re/tree/2255d9a48a533dc5cfceb6ae628fc64ecc031a9c/experiment'
        },
        {
          date: '2026-11-24',
          title: 'Final presentation',
          description: 'Presented the ISDN5240 group project on robotic calligraphy, from stroke trajectories to simulated Panda motion and ink rendering.'
        },
        {
          date: '2026-10-26',
          title: 'Overview and Viser yi recording updated',
          description: 'Refreshed the project overview and added a continuous Viser recording of the Panda writing 一 (yi), with source provenance for both visuals.',
          source: 'https://github.com/lhddw02/CalliRewrite_Re/commit/bf0574962410c7d87b1672fb0d291e223fee9260'
        },
        {
          date: '2026-10-20',
          title: 'Panda calligraphy reimplementation added',
          description: 'The “first reimplement” repository update adds the standalone viewer, scripted strokes, deformable brush model, and a reproducible static preview.',
          source: 'https://github.com/lhddw02/CalliRewrite_Re/commit/645d14d4a0cdaa661d289f513d638bebc2a71661'
        }
      ]
    },
    {
      id: 'final-year-project',
      name: 'Follow-me Robot',
      category: 'Application Project',
      description: 'A robot designed to follow a specific target using UWB technology, with automatic obstacle avoidance to support nearby assistance.',
      stack: [],
      status: 'Finished',
      repo: '',
      demo: '',
      featured: true,
      visual: 'signal',
      image: 'assets/projects/72_MR02b-24_FinalPoster_ppt.jpg', // e.g. 'assets/projects/follow-me-robot.jpg'
      imageAlt: 'The final poster of the FYP', // Describe the image for visitors using a screen reader.
      imageFit: 'contain', // Keep the complete project poster visible.
      features: ['UWB-based target tracking.', 'Automatic obstacle avoidance.', 'Final-year project presented to academic and industry audiences.'],
      updates: [
        {
          date: '2025-05-12',
          title: 'Oral Presentation (The end)',
          description: 'Group Oral Presentation to a panel of judges. We presented our FYP aim and the overall design of our robot. The professors provided useful and insightful comments on our project and design.'
        },
        {
          date: '2025-05-02',
          title: 'Industry Day',
          description: 'We showcase our final product to the industry representatives. We received valuable comments, feedbacks and suggestions from the industry to meet the niche of the market.'
        },
        {
          date: '2025-01-10',
          title: 'Midterm Poster Presentation',
          description: 'We have updated our latest progress and communicate with judges and colleagues. We received many useful comments and ideas on improving our project and make our project more practical.'
        }
      ]
    },
    {
      id: 'mearm',
      name: 'MeArm · Simulation & Control',
      category: 'Robotics simulation',
      description: 'An articulated MeArm Classic V1 simulation workspace combining joint and Cartesian control, contact-based cube manipulation, and an Arduino command bridge.',
      stack: ['Python', 'MuJoCo', 'NumPy', 'Arduino', 'URDF / SDF'],
      status: 'Building',
      repo: 'https://github.com/lhddw02/MeArm',
      demo: '',
      featured: false,
      visual: 'relay',
      image: 'assets/projects/mearm/pick_place.gif',
      imageAlt: 'Animated MuJoCo simulation of the MeArm picking up and moving a cube',
      imageFit: 'contain',
      context: 'Adaptation and simulation of the existing MeArm design. Validation covers MuJoCo, software tests, Arduino dry runs, and firmware compilation; physical-arm execution and Gazebo runtime validation remain future work.',
      features: [
        'Four independent controls with passive joint couplings that keep the gripper level.',
        'Forward and inverse kinematics for joint commands and millimetre Cartesian targets.',
        'Colored-cube scenes with contact- and friction-based simulated pick-and-place.'
      ],
      contributions: [
        'Adapted the MeArm model into a reproducible MJCF / SDF / URDF pipeline, correcting inertias, mimic limits, and collision geometry.',
        'Implemented independent Python kinematics and inverse-kinematics branch selection with actuator-limit checks.',
        'Added bidirectional Arduino command synchronization with calibration settings, explicit arming, speed limits, and a watchdog.'
      ],
      links: [
        {label: 'Simulation guide', url: 'https://github.com/lhddw02/MeArm#readme'},
        {label: 'Recorded animation', url: 'assets/projects/mearm/pick_place.gif'}
      ],
      gallery: [
        {
          src: 'assets/projects/mearm/pick_place.gif',
          alt: 'Recorded simulation of the MeArm grasping and moving a cube',
          caption: 'Recorded, sped-up MuJoCo pick-and-place sequence from the project repository.',
          source: 'https://github.com/lhddw02/MeArm/blob/f7220caf60915a62a17f11d964fcdeaeaf0ed38b/docs/pick_place.gif'
        },
        {
          src: 'assets/projects/mearm/preview.png',
          alt: 'MeArm Classic V1 in a MuJoCo scene with articulated links and an open gripper',
          caption: 'The articulated MeArm model in MuJoCo, using the repository’s existing robot geometry.',
          source: 'https://github.com/lhddw02/MeArm/blob/f7220caf60915a62a17f11d964fcdeaeaf0ed38b/docs/preview.png'
        },
        {
          src: 'assets/projects/mearm/cube_scene.png',
          alt: 'Simulated MeArm next to a tabletop with red, blue, green, and yellow cubes',
          caption: 'The tabletop manipulation scene used for manual control and simulated cube pick-and-place.',
          source: 'https://github.com/lhddw02/MeArm/blob/f7220caf60915a62a17f11d964fcdeaeaf0ed38b/docs/cube_scene.png'
        }
      ],
      attribution: 'Original MeArm hardware: MeArm / Ben Gray / phenoptix. The source repository credits Jakub Sikora’s community ROS assembly. Portfolio highlights concern model adaptation, kinematics, and control integration.',
      updates: [
        {
          date: '2026-10-20',
          title: 'Simulation visuals and recorded manipulation added',
          description: 'The “added images” repository update includes the articulated model render, colored-cube scene, and a recorded pick-and-place animation.',
          source: 'https://github.com/lhddw02/MeArm/commit/f7220caf60915a62a17f11d964fcdeaeaf0ed38b'
        }
      ]
    },
    {
      id: 'so-arm',
      name: 'SO-ARM · Kinematics & Manipulation',
      category: 'Robotics simulation',
      description: 'A ROS 2 workspace for SO100 tabletop pick-and-place and an interactive forward-kinematics lab, with joint controls, live transforms, and Jacobian visualization.',
      stack: ['ROS 2 Humble', 'Gazebo', 'Python', 'C++', 'RViz'],
      status: 'Building',
      repo: 'https://github.com/lhddw02/so-arm_ws',
      demo: '',
      featured: false,
      visual: 'fieldnotes',
      image: 'assets/projects/so-arm/fk-dashboard.png',
      imageAlt: 'SO100 forward-kinematics dashboard displaying joint angles, tool pose, and transformation matrices',
      imageFit: 'contain',
      context: 'The workspace uses the existing SO100 model and ROS 2 Humble / Gazebo Classic. Pick-and-place uses an assisted grasp; the separate kinematics lab uses an idealized, zero-gravity scene for transform experiments.',
      features: [
        'A tabletop cube pick-and-place cycle with arm and gripper trajectory controllers and final-pose checks.',
        'Joint sliders, a live Qt dashboard, and RViz coordinate frames and tool-centre trajectory markers.',
        'Five-joint forward kinematics, transform-chain inspection, and a position Jacobian with small-motion visualization.'
      ],
      contributions: [
        'Built a measured-state kinematics lab linking joint controls, analytical transforms, Jacobian calculations, and RViz markers.',
        'Integrated controller-aware launch orchestration and a C++ assisted-grasp plugin for the tabletop demonstration.',
        'Added mathematical checks and headless smoke-test scripts for kinematics, controller behavior, and object placement.'
      ],
      links: [{label: 'Kinematics guide', url: 'https://github.com/lhddw02/so-arm_ws/blob/main/FK_LEARNING.md'}],
      gallery: [
        {
          src: 'assets/projects/so-arm/fk-dashboard.png',
          alt: 'Forward-kinematics lab with desired and measured angles, TCP pose, and base-to-tool and world-to-tool matrices',
          caption: 'The live dashboard exposes measured joint states, tool pose, and transform matrices for the SO100 learning workspace.',
          source: 'https://github.com/lhddw02/so-arm_ws/blob/06d684578997ba114c5bcf6666d7769fe090a826/docs/fk_dashboard.png'
        },
        {
          src: 'assets/projects/so-arm/fk-sliders.png',
          alt: 'Joint sliders for shoulder pan, shoulder lift, elbow flex, wrist flex, wrist roll, and gripper',
          caption: 'Independent joint controls publish desired angles while the dashboard reports the simulator’s measured states.',
          source: 'https://github.com/lhddw02/so-arm_ws/blob/06d684578997ba114c5bcf6666d7769fe090a826/docs/fk_sliders.png'
        }
      ],
      attribution: 'Robot geometry and original joint definitions are retained from the supplied SO100 model. The project contributions focus on simulation integration, control, kinematics, visualization, and verification.',
      updates: [
        {
          date: '2026-10-08',
          title: 'SO-ARM simulation workspace published',
          description: 'The initial repository snapshot includes the pick-and-place workspace, interactive kinematics lab, documentation, and verification scripts.',
          source: 'https://github.com/lhddw02/so-arm_ws/commit/06d684578997ba114c5bcf6666d7769fe090a826'
        }
      ]
    },
    {
      id: 'ocean-ros-simulation',
      name: 'Ocean ROS · Waves & Drone Landing',
      category: 'Marine robotics simulation',
      description: 'A ROS 2 and Gazebo testbed for camera-guided drone landings on a wave-driven floating station, running in Docker on Windows.',
      stack: ['ROS 2 Humble', 'Gazebo Harmonic', 'Python', 'C++', 'AprilTag', 'Docker / WSL2'],
      status: 'Building',
      repo: 'https://github.com/lhddw02/ocean-ros-gz-sim',
      demo: '',
      featured: true,
      visual: 'relay',
      image: 'assets/projects/ocean-ros/drone-landing.gif',
      imageAlt: 'Animated Gazebo simulation of a drone resetting and landing on a floating ocean station, alongside its live downward-camera AprilTag view',
      imageFit: 'contain',
      context: 'Camera-guided landing on a floating station in Gazebo. The outer landing loop uses rendered AprilTag images; Gazebo supplies the multicopter velocity and attitude inner loop. The demonstrated results are from simulation.',
      features: [
        'FFT ocean waves with buoyancy, hydrodynamic forces, and a moored floating landing station.',
        'Downward-camera AprilTag detection, visual alignment, descent, and contact-confirmed touchdown.',
        'A live annotated camera view and in-window replay control that resets the scene and starts a fresh landing.'
      ],
      contributions: [
        'Integrated ROS 2 Humble and Gazebo Harmonic in Docker, with GPU-accelerated WSLg graphics and bridged simulation topics.',
        'Implemented AprilTag-based relative-pose landing control, camera overlays, and contact-confirmed motor shutdown.',
        'Added reset-aware station and contact plugins, repeatable landing controls, and independent simulation verification.'
      ],
      links: [
        {label: 'Landing guide', url: 'https://github.com/lhddw02/ocean-ros-gz-sim/blob/main/LANDING.md'},
        {label: 'Recorded landing GIF', url: 'assets/projects/ocean-ros/drone-landing.gif'}
      ],
      gallery: [
        {
          src: 'assets/projects/ocean-ros/drone-landing.gif',
          alt: 'Gazebo recording of a fresh AprilTag-guided landing after a scene reset, with the connected drone model and live camera panel visible',
          caption: 'Actual Gazebo capture, 24 October 2026. The replay control resets the scene and starts a fresh AprilTag-guided landing, with the live camera view alongside.',
          source: 'https://github.com/lhddw02/ocean-ros-gz-sim/blob/7f0443a5dbbfb240b5f294f2981f0c9b6e6ed905/verification/landing-visual-update/replay-landing.gif'
        }
      ],
      attribution: 'Ocean wave simulation and material assets build on ASV Wave Sim by srmainwaring (GPL-3.0). Project highlights concern ROS / Gazebo integration, the floating-station scene, camera-guided landing, and replay controls.',
      updates: [
        {
          date: '2026-10-24',
          title: 'Camera-guided landing and replay demonstrated',
          description: 'Verified the connected drone model, live AprilTag camera view, contact-confirmed touchdown, and scene-reset-to-landing workflow in Gazebo.',
          source: 'https://github.com/lhddw02/ocean-ros-gz-sim/blob/7f0443a5dbbfb240b5f294f2981f0c9b6e6ed905/LANDING.md'
        }
      ]
    }
  ],
  github: {
    enabled: false
  },
  sampleContent: false
};
