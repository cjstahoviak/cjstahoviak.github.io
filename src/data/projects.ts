// Single source of truth for projects.
// Rendered by the home page list (index.astro) and the projects page
// (projects.astro). Edit here — both pages update. The exported list is
// sorted newest first.

import type { IconName, Thumbnail } from "./media";
import ggikPlus from "../assets/projects/ggik-plus.png";
import hpcg from "../assets/projects/hpcg-benchmark.png";
import hpl from "../assets/projects/hpl-benchmark.png";
import lostInTranslation from "../assets/projects/lost-in-translation.png";
import retrieval from "../assets/projects/multimodal-argument-retrieval.png";
import policyValue from "../assets/projects/policy-vs-value-learning.png";
import quadrotor from "../assets/projects/quadrotor-upward-kick.png";
import sunspot from "../assets/projects/sunspot-forecasting.png";
import sweptVolume from "../assets/projects/swept-volume-regression.png";
import vitAttention from "../assets/projects/vit-attention-analysis.jpg";

export interface Project {
  title: string;
  /** Full description, shown on the projects page. */
  description: string;
  /** Year of the work, shown beside the title. */
  year: number;
  /** 2–5 skills demonstrated by the project. Shown on the projects page. */
  skillTags: string[];
  /** Primary destination — live site, repo, or write-up. Renders "View page". */
  link?: string;
  /** Optional live demo, when it is separate from `link`. Renders "View demo". */
  demo?: string;
  /** Source code repository. Renders "View code". */
  code?: string;
  /** Write-up PDF, a path under public/papers. Renders "Read paper". */
  paper?: string;
  /**
   * Image beside the entry, on the projects page and the home page. A click
   * opens it full size.
   */
  image?: Thumbnail;
  /** Icon shown in the image's place when there is none. Defaults to code-xml. */
  icon?: IconName;
  /**
   * Optional shorter variants for the home page, which lists each project in
   * a line or two. Any field omitted here falls back to the full version.
   */
  featured?: {
    description?: string;
  };
}

const entries: Project[] = [
  {
    title: "RL Quadrotor Control",
    year: 2026,
    description:
      "Deep reinforcement learning for quadrotor control, with separate policies for tracking, hovering, and intercept. Trained in MuJoCo with PyTorch and JAX/Brax, plus a fast NumPy simulator extended for rapid iteration.",
    skillTags: ["Reinforcement Learning", "PyTorch", "JAX/Brax", "MuJoCo"],
    code: "https://github.com/cjstahoviak/Bidirectional-Quadrotor",
    image: {
      src: quadrotor,
      alt: "Animation of two simulated quadrotors after the same upward 4 m/s kick, beside a plot of their height. The unidirectional one can only cut thrust and peaks 0.82 m above its target; the bidirectional one fires reverse thrust, drawn in red, to push itself back down and peaks at 0.45 m.",
      video: "/media/quadrotor-upward-kick.mp4",
      href: "/media/quadrotor-upward-kick.gif",
    },
    featured: {
      description:
        "Deep reinforcement learning policies for quadrotor tracking, hovering, and intercept, trained in MuJoCo.",
    },
  },
  {
    title: "GGIK+: Learned Inverse Kinematics with Graph Attention",
    year: 2025,
    description:
      "An extension of the Generative Graphical Inverse Kinematics (GGIK) model, written with Gabriel Urbaitis, aimed at robots whose consecutive joint axes are not coplanar. It adds direction vectors to the distance-graph formulation and attention-weighted message passing to the equivariant graph network. Trained on 5,120 randomly generated arms with 5 to 8 joints, GGIK+ did not beat the base model, but the base model itself improved when trained on the non-coplanar data.",
    skillTags: ["Graph Neural Networks", "Robot Kinematics", "Generative Models", "PyTorch"],
    code: "https://github.com/cjstahoviak/generative-graphik",
    paper: "/papers/ggik-plus.pdf",
    image: {
      src: ggikPlus,
      alt: "Flow diagram of one graph attention layer: node positions, node types and edge attributes pass through small networks that produce an attention score, a hidden message and a spatial message, which are summed to update each node.",
    },
    featured: {
      description:
        "Graph attention and direction vectors added to a generative inverse kinematics model, for robots with non-coplanar joint axes.",
    },
  },
  {
    title: "Vision Transformer Attention Analysis",
    year: 2025,
    description:
      "A look inside a pretrained Vision Transformer as it classifies a single image. Class-token attention is overlaid on the image layer by layer and head by head, mean attention distance is measured for every head, and the result is compared with Grad-CAM on ResNet-50. Attention converges onto a few anchor points by the final layer, while the CNN stays on the animal itself.",
    skillTags: ["Vision Transformers", "Interpretability", "Computer Vision", "PyTorch"],
    code: "https://github.com/cjstahoviak/ViT-Attention-Analysis",
    paper: "/papers/vit-attention-analysis.pdf",
    image: {
      src: vitAttention,
      alt: "Three panels: a photo of a red panda on a branch, a ResNet-50 Grad-CAM heatmap concentrated on the animal, and a Vision Transformer attention overlay with a few small bright spots spread across the image.",
    },
    featured: {
      description:
        "Visualizing where a Vision Transformer attends, layer by layer, against Grad-CAM on a CNN.",
    },
  },
  {
    title: "Policy vs. Value Learning on Lunar Lander",
    year: 2025,
    description:
      "REINFORCE, SARSA and DQN implemented in Python and trained for 2,000 episodes each on Gymnasium's Lunar Lander, with epsilon-greedy and Boltzmann exploration written by hand. Thirty configurations vary the learning rate, discount factor and exploration setting one at a time. Lowering the learning rate helped every algorithm, and DQN was the most sensitive to changes in exploration.",
    skillTags: ["Reinforcement Learning", "DQN", "Policy Gradients", "Gymnasium"],
    paper: "/papers/policy-vs-value-learning.pdf",
    image: {
      src: policyValue,
      alt: "Line chart of the 20-episode moving average reward over 2,000 episodes for the best configuration of each algorithm. DQN and SARSA climb to between 100 and 150, while REINFORCE stays below zero until about episode 1,600.",
    },
    featured: {
      description:
        "REINFORCE, SARSA and DQN compared across thirty hyperparameter configurations on Lunar Lander.",
    },
  },
  {
    title: "Legislature Summarizer",
    year: 2025,
    description:
      "AI-powered web application that consolidates and summarizes government legislation, making policy accessible and searchable. Built during the 2025 Lobo Hackathon, where it placed fourth.",
    skillTags: ["NLP", "LLMs", "Web Development"],
    icon: "landmark",
    featured: {
      description:
        "AI-powered web app for consolidating and summarizing government legislation. 4th place at Lobo Hackathon.",
    },
  },
  {
    title: "High-Performance Linpack on Two Clusters",
    year: 2025,
    description:
      "A team report, with Joseph Hoang and Steven Zuniga, on running the HPL benchmark on two University of New Mexico clusters. It tests Amdahl's law on Easley and Gustafson's law on Hopper, then varies eight HPL parameters one at a time. I wrote the SLURM job templates the team built on and ran the parameter sweep, which showed the broadcast and row-swap settings mattered most. The team's best run reached 20.8 TFLOPS on 256 processes.",
    skillTags: ["High-Performance Computing", "MPI", "SLURM", "Benchmarking"],
    paper: "/papers/hpl-benchmark.pdf",
    image: {
      src: hpl,
      alt: "Eight small line charts, one per HPL parameter, each plotting run time and GFLOPS as that parameter changes. Most are nearly flat; the broadcast and swap charts show the largest changes.",
    },
    featured: {
      description:
        "Scaling laws and a parameter sweep for the HPL benchmark on two university clusters.",
    },
  },
  {
    title: "High-Performance Conjugate Gradient on GPUs and CPUs",
    year: 2025,
    description:
      "A team report, with Gregory Ziter-Glass and Evelyn Sanchez, on the HPCG benchmark on the University of New Mexico's Easley cluster. It compares CPU-only runs with NVIDIA L40 and H100 GPUs, and measures strong and weak scaling on CPU nodes. My part traced runs that failed to converge to HPCG's three-level multigrid preconditioner: the grid dimension has to stay even through three halvings.",
    skillTags: ["High-Performance Computing", "GPU Computing", "MPI", "Benchmarking"],
    paper: "/papers/hpcg-benchmark.pdf",
    image: {
      src: hpcg,
      alt: "Line chart of HPCG performance in GFLOPS per second against problem size. The CPU-only line stays near zero, three L40 GPUs level off near 400, and two H100 GPUs keep climbing past 1,100.",
    },
    featured: {
      description:
        "CPU and GPU performance, scaling, and multigrid behaviour of the HPCG benchmark.",
    },
  },
  {
    title: "Retrieval-Augmented Generation on Reddit Communities",
    year: 2025,
    description:
      "A retrieval-augmented generation pipeline over 100,000 comments from each of two subreddits, with FAISS for retrieval. Sentence-transformer embeddings are compared with Node2Vec, graph convolution, concatenation, and attention-based fusion of text and graph embeddings. Retrieval surfaced comments in each community's own voice, but they did not improve the language model's answers.",
    skillTags: ["RAG", "FAISS", "Graph Neural Networks", "NLP"],
    code: "https://github.com/cjstahoviak/RAG-Enhanced-Subreddit-Response-Modeling",
    paper: "/papers/multimodal-argument-retrieval.pdf",
    image: {
      src: retrieval,
      alt: "Block diagram: graph embeddings and text embeddings each pass through an encoder, are concatenated and scored, fused with cross-modal attention and a graph attention layer, then projected to an output embedding.",
    },
    featured: {
      description:
        "Text and graph embeddings compared for retrieval-augmented generation over two subreddits.",
    },
  },
  {
    title: "Sunspot Forecasting with Sequence Models",
    year: 2025,
    description:
      "RNN, LSTM, GRU and Mamba models trained in PyTorch on NOAA's monthly sunspot record, which goes back to 1749, across 28 hyperparameter configurations. The three recurrent models finished within a few percent of each other, with a best RMSE near 0.057, a sign that a single-feature series this simple does not reward the more complex architectures.",
    skillTags: ["Time Series", "Recurrent Networks", "Mamba", "PyTorch"],
    code: "https://github.com/cjstahoviak/ST-Adv-Machine-Learning_Solar-Weather-Lab-Predicting-Sunspot-Activity",
    paper: "/papers/predicting-sunspot-activity.pdf",
    image: {
      src: sunspot,
      alt: "Line chart of normalized sunspot number over about 570 months of test data, showing four solar cycles, with the predictions of the four models closely following the true values.",
    },
    featured: {
      description:
        "RNN, LSTM, GRU and Mamba compared on NOAA's monthly sunspot record.",
    },
  },
  {
    title: "Swept-Volume Regression with Deep Networks",
    year: 2025,
    description:
      "A neural network that predicts the volume of space a robot sweeps through between a start and an end configuration, trained on 100,000 samples. A grid over network depth and width, cross-validated five times, was followed by an Optuna Bayesian search that cut test loss by 66 percent, from 6.38 to 2.14, at the cost of a much larger model.",
    skillTags: ["Deep Learning", "Hyperparameter Search", "Optuna"],
    paper: "/papers/swept-volume-regression.pdf",
    image: {
      src: sweptVolume,
      alt: "Line chart of evaluation loss on a log scale over 1,000 epochs for two-layer networks with 32, 64, 128 and 256 neurons per layer. Loss falls for every network and ends lower the wider the network.",
    },
    featured: {
      description:
        "Predicting a robot's swept volume with a deep network tuned by Bayesian search.",
    },
  },
  {
    title: "Lost in Translation",
    year: 2020,
    description:
      "A web application that emulates the game of telephone with a randomized list of languages. Text is translated from one language directly to the next until a set limit is reached. The result is a strange and funny adaptation of the original text, often with odd grammar and vocabulary usage.",
    skillTags: ["JavaScript", "Web Development", "REST APIs"],
    image: {
      src: lostInTranslation,
      alt: "The Lost in Translation app: a passage from Moby-Dick in the input box, a relay of language chips running from Polish and Latin to Norwegian, and an arrow pointing to English.",
    },
    link: "https://calvinstahoviak.com/lost-in-translation",
    featured: {
      description:
        "Experience the classic game of telephone with an assortment of randomized languages that adapts text in fun ways.",
    },
  },
];

/**
 * Newest first, sorted at build time. The sort is stable, so projects sharing a
 * year keep the order they appear in above — reorder them there to control it.
 */
export const projects: Project[] = [...entries].sort((a, b) => b.year - a.year);

/** The home page lists only the first few; the projects page lists them all. */
export const homeProjects: Project[] = projects.slice(0, 5);
