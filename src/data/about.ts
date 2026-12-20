// Single source of truth for the About page: skills, experience, education
// and awards. about.astro is layout only, so revising any of this never means
// touching markup. Keep the wording in step with the resume.
//
// Wrap a phrase in **double asterisks** to make it stand out (skills and
// bullet points). Keep it to the few things a skimming reader must catch.

export interface SkillGroup {
  title: string;
  skills: string[];
}

export interface CareerEntry {
  title: string;
  subtitle: string;
  date: string;
  location: string;
  items?: string[];
}

export interface Award {
  year: string;
  title: string;
  description: string;
}

export const skills: SkillGroup[] = [
  {
    title: "Languages",
    skills: [
      "**C++**",
      "**CUDA**",
      "C",
      "**Python**",
      "Bash",
      "MATLAB",
      "Java",
      "TypeScript",
      "Haskell",
      "HTML/CSS",
      "XML",
    ],
  },
  {
    title: "Robotics",
    skills: [
      "**ROS / ROS 2**",
      "MoveIt",
      "Nav2",
      "RViz",
      "rqt",
      "Foxglove",
      "**MuJoCo**",
      "**Gazebo**",
      "Isaac Sim/Lab",
      "URDF",
      "SLAM",
      "Kalman Filtering",
      "**Admittance/Impedance Control**",
      "Occupancy Mapping",
      "Motion Planning",
      "Inverse Kinematics",
    ],
  },
  {
    title: "Machine Learning",
    skills: [
      "**PyTorch**",
      "**JAX/Brax**",
      "TensorFlow",
      "ONNX",
      "TensorRT",
      "**YOLO**",
      "GNNs (PyTorch Geometric)",
      "scikit-learn",
      "Gymnasium",
      "Stable-Baselines3",
      "MLflow",
      "Optuna",
      "Vision Transformers (timm)",
      "Variational Autoencoders",
      "Sequence Models (LSTM, GRU, Mamba)",
      "NumPy",
      "pandas",
      "Matplotlib",
      "Jupyter",
      "RAG (FAISS, Sentence Transformers)",
      "**Reinforcement Learning**",
    ],
  },
  {
    title: "Computer Vision",
    skills: [
      "**OpenCV**",
      "PCL",
      "MediaPipe",
      "Tesseract",
      "EasyOCR",
      "**Object Detection & Tracking**",
      "**Segmentation**",
      "**OCR**",
      "Camera Calibration",
      "Point Cloud Processing",
      "OpenGL",
    ],
  },
  {
    title: "Hardware",
    skills: [
      "RGBD Sensors",
      "Intel RealSense",
      "AprilTag",
      "**Mobile Robot Platforms**",
      "**Robotic Manipulators**",
      "Low-Level Sensor I/O",
    ],
  },
  {
    title: "Developer Tools",
    skills: [
      "Git",
      "Conda",
      "Podman",
      "CMake",
      "**CI/CD Pipelines**",
      "GitHub Actions",
      "**Linux**",
      "VS Code",
      "Simulink",
      "SolidWorks",
      "SLURM",
      "MPI",
      "Apptainer/Singularity",
      "LaTeX",
      "Claude Code",
      "LLM APIs (Anthropic, OpenAI)",
      "**Agentic AI Coordination**",
      "Firebase",
      "Flutter",
    ],
  },
];

/** Newest first. */
export const experience: CareerEntry[] = [
  {
    title: "Member of Technical Staff (Robotics & Computer Vision)",
    subtitle: "Sandia National Laboratories",
    date: "Aug. 2026 — Present",
    location: "Albuquerque, NM",
    items: [
      "Own **computer vision for robotic automated assembly**: multi-camera segmentation, tracking, and OCR of small objects (C++, OpenCV, ROS 2, NATS).",
      "Build the Gazebo simulation of a **dual-arm robot driven by a tool-calling LLM agent** (ROS 2): arm control, simulated cameras, and PSYONIC Ability Hands; helped port the perception pipeline.",
      "Train **deep reinforcement learning policies** for quadrotor tracking, hovering, and intercept in MuJoCo (PyTorch, JAX/Brax); substantially extended the team's fast NumPy simulator.",
      "Extend a **black-box evaluation pipeline for vision models** with new synthetic data generation, experiments, and metrics, including sensitivity to adversarial patterns; write model-comparison reports.",
      "**Secured $15K in internal funding** to lead a time-series forecasting project using the TimesFM foundation model.",
    ],
  },
  {
    title: "R&D Graduate Intern",
    subtitle: "Sandia National Laboratories",
    date: "June 2024 — Aug. 2026",
    location: "Albuquerque, NM",
    items: [
      "Built an **outdoor hand-sign recognition benchmark on a quadruped robot** (ROS 2, PyTorch, YOLO); showed distance matters more than viewing angle, and large pretrained models don't reliably beat task-specific ones.",
      "Developed a **physics-informed neural network** (PyTorch) that rapidly identifies the linear and rotational constraints on an object's motion for robotic manipulation, with **under 1° of error** on three real mechanisms.",
      "Developed a computer vision pipeline that **tracks small objects across multiple video feeds** simultaneously and reads them with OCR (OpenCV, ROS 2, C++).",
    ],
  },
  {
    title: "Graduate Research Assistant",
    subtitle: "University of New Mexico (with Prof. Melanie Moses)",
    date: "Aug. 2023 — Dec. 2025",
    location: "Albuquerque, NM",
    items: [
      "Built **two mobile manipulators and their ROS 2 stack** (C++, Python); developed **dynamic admittance control and coordinated planning** for grasp-free transport, beating static-admittance and position baselines in hardware.",
      "Development spanned mechanical prototyping and assembly, manipulator integration, SLAM-based localization, and pose-estimation pipelines.",
      "**Led two undergraduate researchers** (roadmap, tasks, milestones), both co-authors on the resulting paper.",
    ],
  },
  {
    title: "R&D Undergraduate Intern",
    subtitle: "Sandia National Laboratories",
    date: "Apr. 2019 — Aug. 2022",
    location: "Albuquerque, NM",
    items: [
      "Implemented **low-level PID control for skid-steer mobile robots** using MATLAB, Arduino, and Raspberry Pi, integrated with ROS.",
      "Developed a novel **RGBD-based detection, segmentation, and localization ROS package** in C++ with **custom CUDA kernels**, custom YOLO models trained on curated datasets, OpenCV filters, and custom ROS messaging, estimating object centroids faster than the camera's 30 Hz frame rate on a single GPU; it supported two papers.",
    ],
  },
];

/** Newest first. */
export const education: CareerEntry[] = [
  {
    title: "M.S. Computer Science",
    subtitle: "University of New Mexico — GPA 3.83",
    date: "Aug. 2023 — Dec. 2025",
    location: "Albuquerque, NM",
    items: [
      "**Thesis (awarded distinction)**: Dynamic Admittance Parameterization for Non-Prehensile Multi-Robot Transport with Optimal Coordinated Planning",
      "Coursework: Machine Learning, Advanced ML, Deep Reinforcement Learning, Controls, Parallel Processing, High Performance Computing",
    ],
  },
  {
    title: "B.S. Computer Science",
    subtitle: "University of New Mexico",
    date: "Aug. 2018 — Dec. 2022",
    location: "Albuquerque, NM",
    items: [
      "Core coursework in Data Structures & Algorithms, Design of Large Programs, Computer Logic Design, and Data Organization.",
      "Studied abroad at **Akita International University, Akita, Japan** (Fall 2022).",
    ],
  },
];

export const awards: Award[] = [
  {
    year: "2025",
    title: "Thesis Distinction",
    description:
      "M.S. thesis awarded distinction by UNM Department of Computer Science.",
  },
  {
    year: "2025",
    title: "Lobo Hackathon — 4th Place",
    description:
      "AI-powered web app for consolidating and summarizing government legislation.",
  },
  {
    year: "2025, 2026",
    title: "Science Fair Judge Chair",
    description:
      "Central NM STEM Research Challenge — organized judging panels for regional student research.",
  },
  {
    year: "2025",
    title: "UNM CS Ambassador",
    description:
      "UNM School of Engineering Open House — represented the Computer Science department.",
  },
];
