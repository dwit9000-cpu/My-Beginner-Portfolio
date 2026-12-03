import React, { useState, useEffect, useRef, useMemo, Component } from 'react';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Orbit,
  Layers,
  Sparkles,
  Cpu,
  Terminal,
  ShieldCheck,
  Compass,
  X,
  ArrowUpRight,
  Radio,
  Gauge,
  RotateCcw,
  Globe,
  Code2,
  BrainCircuit,
  BarChart3,
  CheckCircle2,
  Clock,
  Award,
  AlertTriangle,
  Waves,
  FileCheck2,
  ChevronDown,
  ChevronUp,
  Volume2,
  VolumeX,
  TerminalSquare,
  Bot,
  Accessibility,
  MousePointer2,
  Sparkles as SparklesIcon,
  Send
} from 'lucide-react';

// ============================================================================
// 1. CENTRALIZED CONFIGURATION & EDITABLE DATA
// (Simulates src/config/theme.ts & src/data/profile.ts in single-file architecture)
// ============================================================================

export const THEME_CONFIG = {
  colors: {
    background: '#050510',
    secondary: '#080B1A',
    cyan: '#00E5FF',
    violet: '#8B5CF6',
    blue: '#2563EB',
    textPrimary: '#FFFFFF',
    textSecondary: '#94A3B8',
  },
  stage: {
    current: 5,
    total: 5,
    version: 'v1.0.0-stage5',
    code: 'STAGE 05',
    title: 'Final Testing & Launch Ready',
    nextStageLabel: 'LAUNCH READY // v1.0.0-stage5',
    statusText: 'STAGE 5 // FINAL TESTING & LAUNCH READY',
  },
  viewportsTested: ['1920px', '1440px', '1366px', '768px', '390px', '360px'],
};

export const CERTIFICATIONS_DATA = [
  {
    id: 'li-ai-thinking-machines',
    title: 'Artificial Intelligence Foundations: Thinking Machines',
    issuer: 'LinkedIn Learning',
    recipient: 'Dwit Someshwar',
    completedDate: 'Nov 20, 2026 (04:40PM UTC)',
    duration: '1 hour 36 minutes',
    skills: ['Machine Learning', 'Artificial Intelligence (AI)', 'Artificial Intelligence Foundations'],
    certificateId: '21de9e79c468d748a2eeb7c2b9eedc26ac3057424713567936af20e4dc833b2e',
    status: 'Verified Certificate',
    verified: true,
    note: 'Verified completion record for Dwit Someshwar.',
  },
  {
    id: 'li-c-programming-foundations',
    title: 'Complete Guide to C Programming Foundations',
    issuer: 'LinkedIn Learning',
    recipient: 'Dwit Someshwar',
    completedDate: 'Nov 05, 2026 (05:44PM UTC)',
    duration: '5 hours 52 minutes',
    skills: ['C (Programming Language)', 'Programming Foundations'],
    certificateId: '7769114ace5el1945b584e6577f170d4eef0c1dd2686249aelb2cc81450e9d40',
    status: 'Verified Certificate',
    verified: true,
    note: 'Verified completion record for Dwit Someshwar.',
  },
  {
    id: 'li-leadership-feedback',
    title: 'Leadership through Feedback',
    issuer: 'LinkedIn Learning',
    recipient: 'Dwit Someshwar',
    completedDate: 'Nov 14, 2026 (12:09PM UTC)',
    duration: '1 hour 21 minutes',
    skills: ['Constructive Feedback'],
    certificateId: 'fdbcc29f5c1cb8c1bc2d1456821109b992ecce10466d5eala3b45350bcb69dbd',
    status: 'Verified Certificate',
    verified: true,
    note: 'Verified completion record for Dwit Someshwar.',
  },
  {
    id: 'be10x-ai-claude-workshop',
    title: 'AI Tools & Claude Workshop',
    issuer: 'be10x (Certificate.pdf)',
    recipient: 'DWIT SOMESHWAR',
    completedDate: 'November 7th, 2026',
    duration: 'Workshop Completion',
    skills: [
      'AI-Assisted Presentations',
      'AI Data Analysis Workflows',
      'AI Coding & Debugging with Claude',
    ],
    certificateId: 'be10x Verified — Issued Nov 7, 2026',
    status: 'Verified Certificate',
    verified: true,
    note: 'Issued Nov 7, 2026: Covers rapid AI presentation workflows, data analysis, and coding/debugging with AI tools & Claude.',
  },
  {
    id: 'be10x-ai-claude-workshop-cert2',
    title: 'AI Tools & Claude Workshop (Certificate_2.pdf)',
    issuer: 'be10x (Certificate_2.pdf)',
    recipient: 'DWIT SOMESHWAR',
    completedDate: 'November 7th, 2026',
    duration: 'Workshop Completion',
    skills: [
      'Create presentations using AI in under 5 min',
      'Analyse data using AI in under 30 min',
      'Code and Debug using AI in under 10 min',
    ],
    certificateId: 'be10x Verified — Certificate_2.pdf (Issued Nov 7, 2026)',
    status: 'Verified Certificate',
    verified: true,
    note: 'Additional copy/record from Certificate_2.pdf awarded to DWIT SOMESHWAR on November 7th, 2026.',
  },
  {
    id: 'hour-of-code-pdf',
    title: 'The Hour of Code',
    issuer: 'Hour of Code / code.org (file: IBM_Certificate - Copy.pdf)',
    recipient: 'kakarot',
    completedDate: 'Date not listed on certificate',
    duration: 'Introductory CS Hour',
    skills: ['Basic Concepts of Computer Science'],
    certificateId: 'N/A — File: IBM_Certificate - Copy.pdf',
    status: 'Unverified / Name Mismatch ("kakarot")',
    verified: false,
    note: 'Flagged: Recipient name printed on certificate reads "kakarot" rather than "Dwit Someshwar".',
  },
];

export const PROJECTS_DATA = [
  {
    id: 'reinforce-ai',
    title: 'REINFORCE AI — Intelligent Maze Learning System',
    context: 'Reinforcement Learning & Streamlit App',
    summary:
      'Interactive reinforcement learning simulation demonstrating how an AI agent learns to solve a maze using Q-Learning, training episodes, reward tracking, and before/after comparisons.',
    stack: ['Python', 'Reinforcement Learning', 'Q-Learning', 'NumPy', 'Streamlit'],
    plannedBackend: 'Live interactive Streamlit web deployment',
    status: 'Deployed Live Demo',
    liveUrl: 'https://reinforcement-ai-nuyfw3esmavsipxgsdwizi.streamlit.app/',
    githubUrl: 'https://github.com/dwit9000-cpu',
    truthfulnessNote: 'Live Streamlit app link provided by Dwit Someshwar.',
    capabilities: [
      'Q-Learning agent training episodes & interactive maze environment',
      'Before-training vs. after-training behavior comparison & reward analytics',
      'Accessible live on Streamlit Cloud',
    ],
    icon: BrainCircuit,
    featured: true,
  },
  {
    id: 'orca-marine-intelligence',
    title: "ORCA — Marine Intelligence for India's Coast",
    context: 'Smart India Hackathon (SIH) 2026 Prototype',
    summary:
      "Conversational and geospatial marine-intelligence prototype for India's coastal and fishing communities, integrating observation summaries, PFZ signals, alerts, route planning, and an 'Ask ORCA' query assistant.",
    stack: ['HTML5', 'CSS3', 'Vanilla JavaScript', 'Leaflet.js'],
    plannedBackend: 'Planned Node.js + Express API for live INCOIS PFZ, IMD weather, and NDMA SACHET feeds',
    status: 'Prototype Built (Demo / Sample Data)',
    liveUrl: null,
    githubUrl: 'https://github.com/dwit9000-cpu',
    truthfulnessNote:
      'Uses bundled sample/demo observations and illustrative distance calculations — not live official INCOIS, IMD, or Coast Guard feeds and not for navigation.',
    capabilities: [
      'Interactive Leaflet marine map across Arabian Sea, Bay of Bengal, Indian Ocean, Lakshadweep Sea & Andaman Sea with layer toggles (Risk Zones, Ocean Currents, Vessel Tracks, Geo Grid)',
      'Potential Fishing Zones (PFZ) view, Ocean Conditions (temperature, salinity, chlorophyll), Coastal Weather & Marine Hazards modules',
      'Indicative Port Route Planner across Indian coastal ports (Kandla, Veraval, Mumbai, Mangalore, Kochi, Chennai, Visakhapatnam, Port Blair)',
      'Evidence Explorer, Alert Center, grounded "Ask ORCA" natural-language query assistant & EN / HI / GU language toggle',
    ],
    icon: Waves,
    featured: true,
  },
  {
    id: 'ml-analytics',
    title: 'ML ANALYTICS DASHBOARD',
    context: 'Planned Data & Model Explorer',
    summary:
      'Machine learning analytics interface for exploring datasets, visualizations, and model performance metrics using Python data libraries.',
    stack: ['Python', 'NumPy', 'Pandas', 'Streamlit'],
    plannedBackend: 'Data exploration & evaluation workspace (configurable)',
    status: 'Status: Planned / Unverified',
    liveUrl: null,
    githubUrl: 'https://github.com/dwit9000-cpu',
    truthfulnessNote: 'Proposed/planned system — not yet verified as a completed deployment.',
    capabilities: [
      'Dataset inspection with Pandas & NumPy, statistical summaries, and model evaluation views',
    ],
    icon: BarChart3,
    featured: false,
  },
];

export const JOURNEY_MILESTONES_DATA = [
  {
    id: 'milestone-c-foundations',
    period: 'Nov 05, 2026',
    title: 'C Programming Foundations Completed',
    detail: 'Completed "Complete Guide to C Programming Foundations" (5h 52m) via LinkedIn Learning.',
    verified: true,
  },
  {
    id: 'milestone-be10x-claude',
    period: 'Nov 07, 2026',
    title: 'AI Tools & Claude Workshop Completed',
    detail: 'Earned verified certificate from be10x covering AI-assisted presentations, data analysis, and coding/debugging with Claude.',
    verified: true,
  },
  {
    id: 'milestone-feedback-leadership',
    period: 'Nov 14, 2026',
    title: 'Leadership Through Feedback Completed',
    detail: 'Completed "Leadership through Feedback" (1h 21m) via LinkedIn Learning focusing on constructive feedback.',
    verified: true,
  },
  {
    id: 'milestone-ai-foundations',
    period: 'Nov 20, 2026',
    title: 'Artificial Intelligence Foundations Completed',
    detail: 'Completed "Artificial Intelligence Foundations: Thinking Machines" (1h 36m) via LinkedIn Learning.',
    verified: true,
  },
  {
    id: 'milestone-orca-sih',
    period: 'SIH 2026 Prototype',
    title: 'ORCA Marine Intelligence Prototype Built',
    detail: 'Built the interactive ORCA coastal intelligence & Ask ORCA prototype using bundled sample marine datasets.',
    verified: true,
  },
];

export const SKILLS_DATA = {
  Programming: [
    {
      id: 'python',
      name: 'Python (Strong Proficiency)',
      note: 'High proficiency in Python — primary language for AI/ML, scripting, NumPy & Pandas workflows, and Streamlit apps.',
      proficiency: null,
    },
    {
      id: 'c',
      name: 'C (Practical Experience)',
      note: 'Hands-on experience and LinkedIn Learning C Programming Foundations certificate — solid logic, slightly lighter than Python.',
      proficiency: null,
    },
    {
      id: 'javascript',
      name: 'JavaScript',
      note: 'Interactive web & ORCA prototype logic.',
      proficiency: null,
    },
    {
      id: 'typescript',
      name: 'TypeScript',
      note: 'Typed frontend & modular component architecture.',
      proficiency: null,
    },
  ],
  'AI & Machine Learning': [
    {
      id: 'ml',
      name: 'Machine Learning',
      note: 'Supervised/unsupervised learning concepts, feature engineering, training & evaluation.',
      proficiency: null,
    },
    {
      id: 'rl',
      name: 'Reinforcement Learning',
      note: 'Q-Learning agents, rewards, states, policies & maze environment simulations (REINFORCE AI).',
      proficiency: null,
    },
    {
      id: 'nn',
      name: 'Neural Networks & Deep Learning',
      note: 'Network architectures, layers, activations, backpropagation & thinking-machine foundations.',
      proficiency: null,
    },
    {
      id: 'da-eda',
      name: 'Data Analysis & EDA',
      note: 'Exploratory data analysis, pattern discovery, cleaning & metric interpretation with NumPy & Pandas.',
      proficiency: null,
    },
    {
      id: 'ai-workflows',
      name: 'Applied AI Tools & Claude Workflows',
      note: 'Rapid prototyping, AI-assisted coding/debugging, data analysis & presentation workflows (be10x).',
      proficiency: null,
    },
  ],
  'Web Development': [
    { id: 'html', name: 'HTML', note: 'Semantic structure & marine prototype UI', proficiency: null },
    { id: 'css', name: 'CSS', note: 'Responsive layouts, glassmorphism & styling', proficiency: null },
    { id: 'react', name: 'React', note: 'Component-driven UI & interactive state', proficiency: null },
    { id: 'node', name: 'Node.js', note: 'Planned backend integration (configurable)', proficiency: null },
  ],
  Tools: [
    {
      id: 'numpy',
      name: 'NumPy',
      note: 'Numerical arrays, vectorized operations & scientific computing in Python.',
      proficiency: null,
    },
    {
      id: 'pandas',
      name: 'Pandas',
      note: 'DataFrames, filtering, aggregation, transformation & tabular analysis in Python.',
      proficiency: null,
    },
    {
      id: 'github-low-level',
      name: 'GitHub (Low-Level / Repo Workflows)',
      note: 'Comfortable with low-level Git & GitHub repository management, branches, commits, diffs & workflows.',
      proficiency: null,
    },
    {
      id: 'vscode-low-level',
      name: 'VS Code (Low-Level / Power Usage)',
      note: 'Comfortable using VS Code at a low level — workspace settings, tasks, debugging, extensions & terminal workflows.',
      proficiency: null,
    },
    { id: 'git', name: 'Git', note: 'Version control, commits, branches & history tracking', proficiency: null },
    { id: 'streamlit', name: 'Streamlit', note: 'Interactive Python AI/ML & RL web apps (REINFORCE AI)', proficiency: null },
  ],
};

export const CONTACT_INFO_DATA = {
  name: 'Dwit Someshwar',
  email: 'Someshwardwit@gmail.com',
  githubUrl: 'https://github.com/dwit9000-cpu',
  linkedinUrl: 'https://www.linkedin.com/in/dwit-someshwar-a82920430',
  xHandle: '@Kakarot_9K',
  xUrl: 'https://x.com/Kakarot_9K',
  portraitUrl: 'Mypic.jpeg',
};

export const NEXUS_DATA = {
  certifications: CERTIFICATIONS_DATA,
  projects: PROJECTS_DATA,
  journeyMilestones: JOURNEY_MILESTONES_DATA,
  skills: SKILLS_DATA,
  contact: CONTACT_INFO_DATA,
};

export const PROFILE_DATA = {
  name: 'Dwit Someshwar',
  title: 'AI/ML ENGINEER & DEVELOPER',
  brand: 'NEXUS',
  subtitle: 'AI DIGITAL UNIVERSE',
  tagline: 'Explore the mind behind the machine.',
  intro:
    "I'm Dwit Someshwar — an ambitious learner and aspiring AI/ML engineer passionate about building intelligent systems, working deeply with Python (NumPy & Pandas) and C, mastering low-level GitHub and VS Code workflows, and exploring AI/ML from fundamentals to interactive applications.",
  aboutDetailed:
    "I am Dwit Someshwar, an ambitious learner driven to master artificial intelligence, machine learning, and software engineering from the ground up. I have strong proficiency in Python—including NumPy and Pandas for data and numerical work—solid programming experience in C (a little lighter in depth than Python, yet strong in core logic), and hands-on comfort with low-level GitHub and VS Code workflows. Across AI & Machine Learning, I explore machine learning fundamentals, reinforcement learning (such as Q-Learning in REINFORCE AI), neural networks, data analysis, and AI-assisted development tools.",
  portraitUrl: 'Mypic.jpeg',
  upcomingPlanets: [
    { id: '01', name: 'PROFILE', role: 'About Me, Identity & Credentials' },
    { id: '02', name: 'SKILLS', role: 'Interactive Technical Constellation' },
    { id: '03', name: 'PROJECTS', role: 'REINFORCE AI, ORCA & ML Lab' },
    { id: '04', name: 'JOURNEY', role: 'Milestones & Learning Timeline' },
    { id: '05', name: 'CONNECT', role: 'Email, GitHub, LinkedIn & X' },
  ],
  projectPreviews: PROJECTS_DATA,
};

// ============================================================================
// 2. WEBGL DETECTION & ERROR BOUNDARY
// ============================================================================

function detectWebGLSupport() {
  try {
    if (typeof window === 'undefined') return false;
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    return Boolean(gl && gl instanceof WebGLRenderingContext);
  } catch {
    return false;
  }
}

class SceneErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    // Gracefully log without crashing the UI
    console.warn('NEXUS 3D Viewport switched to fallback renderer:', error);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

// ============================================================================
// 3. WEBGL FALLBACK COSMIC CORE (SVG + CSS ANIMATION)
// ============================================================================

function CosmicCoreFallback({ mouseOffset }) {
  const translateX = (mouseOffset?.x || 0) * -18;
  const translateY = (mouseOffset?.y || 0) * -18;

  return (
    <div
      className="fixed inset-0 flex items-center justify-center overflow-hidden pointer-events-none select-none"
      aria-hidden="true"
    >
      {/* Ambient nebula backdrop */}
      <div
        className="absolute w-[620px] h-[620px] rounded-full opacity-35 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(139,92,246,0.45) 0%, rgba(37,99,235,0.25) 45%, rgba(5,5,16,0) 75%)',
          transform: `translate(${translateX * 0.5}px, ${translateY * 0.5}px)`,
        }}
      />

      {/* SVG Holographic Core Fallback */}
      <div
        className="relative w-[320px] h-[320px] sm:w-[440px] sm:h-[440px] transition-transform duration-300 ease-out"
        style={{
          transform: `translate(${translateX}px, ${translateY}px)`,
        }}
      >
        <svg
          viewBox="0 0 400 400"
          className="w-full h-full overflow-visible"
        >
          <defs>
            <radialGradient id="nexusCoreGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.9" />
              <stop offset="45%" stopColor="#2563EB" stopOpacity="0.55" />
              <stop offset="80%" stopColor="#8B5CF6" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#050510" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="ringGradCyan" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.85" />
              <stop offset="50%" stopColor="#8B5CF6" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#00E5FF" stopOpacity="0.85" />
            </linearGradient>
          </defs>

          {/* Outer atmospheric aura */}
          <circle cx="200" cy="200" r="150" fill="url(#nexusCoreGrad)" />

          {/* Orbital Ring 1 */}
          <g className="origin-center animate-[spin_24s_linear_infinite]">
            <ellipse
              cx="200"
              cy="200"
              rx="172"
              ry="58"
              fill="none"
              stroke="url(#ringGradCyan)"
              strokeWidth="1.2"
              strokeDasharray="6 4"
              transform="rotate(-24 200 200)"
            />
            <circle cx="356" cy="130" r="4.5" fill="#00E5FF" />
          </g>

          {/* Orbital Ring 2 */}
          <g className="origin-center animate-[spin_32s_linear_infinite_reverse]">
            <ellipse
              cx="200"
              cy="200"
              rx="156"
              ry="48"
              fill="none"
              stroke="#8B5CF6"
              strokeOpacity="0.65"
              strokeWidth="1"
              transform="rotate(32 200 200)"
            />
            <circle cx="66" cy="116" r="4" fill="#8B5CF6" />
          </g>

          {/* Wireframe Geodesic Rings */}
          <circle
            cx="200"
            cy="200"
            r="86"
            fill="none"
            stroke="#00E5FF"
            strokeOpacity="0.45"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          <circle
            cx="200"
            cy="200"
            r="64"
            fill="rgba(37, 99, 235, 0.25)"
            stroke="#00E5FF"
            strokeOpacity="0.7"
            strokeWidth="1.5"
          />
          <circle cx="200" cy="200" r="32" fill="#00E5FF" fillOpacity="0.35" />
        </svg>
      </div>
    </div>
  );
}

// ============================================================================
// 4. THREE.JS 3D PORTAL SCENE (CENTRAL NEXUS CORE, RINGS & STARFIELD)
// ============================================================================

function NexusPortalCanvas({
  mouseRef,
  boostOrbit,
  resetSignal,
  reducedMotion = false,
  onSceneReady,
  onSceneError,
}) {
  const containerRef = useRef(null);
  const boostRef = useRef(boostOrbit);
  const resetRef = useRef(resetSignal);

  useEffect(() => {
    boostRef.current = boostOrbit;
  }, [boostOrbit]);

  useEffect(() => {
    resetRef.current = resetSignal;
  }, [resetSignal]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer;
    let animationFrameId;

    try {
      // Scene setup
      const scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2(0x050510, 0.022);

      // Camera setup
      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || window.innerHeight;
      const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 200);
      camera.position.set(0, 0.2, 8.6);

      // Renderer setup
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;
      container.appendChild(renderer.domElement);

      // Lighting
      const ambientLight = new THREE.AmbientLight(0x1e293b, 1.4);
      scene.add(ambientLight);

      const cyanLight = new THREE.PointLight(0x00e5ff, 3.2, 30);
      cyanLight.position.set(4.5, 3.5, 5);
      scene.add(cyanLight);

      const violetLight = new THREE.PointLight(0x8b5cf6, 2.8, 30);
      violetLight.position.set(-5, -3, 4);
      scene.add(violetLight);

      const corePointLight = new THREE.PointLight(0x2563eb, 4.0, 14);
      corePointLight.position.set(0, 0, 0);
      scene.add(corePointLight);

      // ----------------------------------------------------------------------
      // A. MULTI-LAYERED DEEP SPACE STARFIELD
      // ----------------------------------------------------------------------
      const createStarLayer = (count, radiusMin, radiusMax, size, colorHex, opacity) => {
        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(count * 3);

        for (let i = 0; i < count; i++) {
          const r = radiusMin + Math.random() * (radiusMax - radiusMin);
          const theta = Math.random() * Math.PI * 2;
          const phi = Math.acos(2 * Math.random() - 1);

          positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
          positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
          positions[i * 3 + 2] = r * Math.cos(phi);
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

        const material = new THREE.PointsMaterial({
          color: colorHex,
          size,
          transparent: true,
          opacity,
          sizeAttenuation: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        });

        return new THREE.Points(geometry, material);
      };

      const distantStars = createStarLayer(1400, 18, 65, 0.085, 0xe2e8f0, 0.72);
      const cyanDust = createStarLayer(320, 4.5, 22, 0.065, 0x00e5ff, 0.55);
      const violetDust = createStarLayer(260, 5.5, 24, 0.075, 0x8b5cf6, 0.48);

      scene.add(distantStars, cyanDust, violetDust);

      // ----------------------------------------------------------------------
      // B. CENTRAL NEXUS ENERGY SPHERE & HOLOGRAPHIC SHELL
      // ----------------------------------------------------------------------
      const nexusGroup = new THREE.Group();
      // Slight right offset on desktop so left hero typography breathes cleanly
      const updateCoreResponsiveOffset = () => {
        const isDesktop = (container.clientWidth || window.innerWidth) >= 1024;
        nexusGroup.position.x = isDesktop ? 1.85 : 0;
        nexusGroup.position.y = isDesktop ? 0.05 : -0.35;
        const scale = isDesktop ? 1.05 : 0.82;
        nexusGroup.scale.setScalar(scale);
      };
      updateCoreResponsiveOffset();
      scene.add(nexusGroup);

      // 1. Inner Luminous Plasma Core
      const innerCoreGeo = new THREE.IcosahedronGeometry(1.18, 4);
      const innerCoreMat = new THREE.MeshStandardMaterial({
        color: 0x0b132b,
        emissive: 0x2563eb,
        emissiveIntensity: 1.35,
        roughness: 0.25,
        metalness: 0.8,
      });
      const innerCore = new THREE.Mesh(innerCoreGeo, innerCoreMat);
      nexusGroup.add(innerCore);

      // 2. Violet Energy Lattice Shell
      const midShellGeo = new THREE.IcosahedronGeometry(1.42, 2);
      const midShellMat = new THREE.MeshBasicMaterial({
        color: 0x8b5cf6,
        wireframe: true,
        transparent: true,
        opacity: 0.34,
        blending: THREE.AdditiveBlending,
      });
      const midShell = new THREE.Mesh(midShellGeo, midShellMat);
      nexusGroup.add(midShell);

      // 3. Outer Holographic Geodesic Wireframe
      const outerShellGeo = new THREE.IcosahedronGeometry(1.68, 1);
      const outerShellMat = new THREE.MeshBasicMaterial({
        color: 0x00e5ff,
        wireframe: true,
        transparent: true,
        opacity: 0.48,
        blending: THREE.AdditiveBlending,
      });
      const outerShell = new THREE.Mesh(outerShellGeo, outerShellMat);
      nexusGroup.add(outerShell);

      // 4. Atmospheric Fresnel Glow Halo (Custom ShaderMaterial)
      const atmosphereGeo = new THREE.SphereGeometry(2.05, 48, 48);
      const atmosphereMat = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.BackSide,
        uniforms: {
          uColorInner: { value: new THREE.Color(0x00e5ff) },
          uColorOuter: { value: new THREE.Color(0x8b5cf6) },
        },
        vertexShader: `
          varying vec3 vNormal;
          varying vec3 vViewPosition;
          void main() {
            vNormal = normalize(normalMatrix * normal);
            vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
            vViewPosition = -mvPosition.xyz;
            gl_Position = projectionMatrix * mvPosition;
          }
        `,
        fragmentShader: `
          uniform vec3 uColorInner;
          uniform vec3 uColorOuter;
          varying vec3 vNormal;
          varying vec3 vViewPosition;
          void main() {
            vec3 viewDir = normalize(vViewPosition);
            float fresnel = pow(1.0 - abs(dot(vNormal, viewDir)), 2.8);
            vec3 glow = mix(uColorOuter, uColorInner, fresnel);
            gl_FragColor = vec4(glow, fresnel * 0.65);
          }
        `,
      });
      const atmosphereMesh = new THREE.Mesh(atmosphereGeo, atmosphereMat);
      nexusGroup.add(atmosphereMesh);

      // ----------------------------------------------------------------------
      // C. ORBITAL RINGS & SATELLITE NODES
      // ----------------------------------------------------------------------
      const createOrbitalAssembly = (radius, tube, tiltX, tiltZ, colorHex) => {
        const orbitPivot = new THREE.Group();
        orbitPivot.rotation.set(tiltX, 0, tiltZ);

        const ringGeo = new THREE.TorusGeometry(radius, tube, 16, 128);
        const ringMat = new THREE.MeshBasicMaterial({
          color: colorHex,
          transparent: true,
          opacity: 0.42,
          blending: THREE.AdditiveBlending,
        });
        const ringMesh = new THREE.Mesh(ringGeo, ringMat);
        ringMesh.rotation.x = Math.PI / 2;
        orbitPivot.add(ringMesh);

        // Satellite Node
        const nodeGroup = new THREE.Group();
        const nodeGeo = new THREE.SphereGeometry(0.075, 16, 16);
        const nodeMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
        const nodeMesh = new THREE.Mesh(nodeGeo, nodeMat);

        const haloGeo = new THREE.SphereGeometry(0.16, 16, 16);
        const haloMat = new THREE.MeshBasicMaterial({
          color: colorHex,
          transparent: true,
          opacity: 0.45,
          blending: THREE.AdditiveBlending,
        });
        const haloMesh = new THREE.Mesh(haloGeo, haloMat);

        nodeGroup.add(nodeMesh, haloMesh);
        nodeGroup.position.set(radius, 0, 0);
        orbitPivot.add(nodeGroup);

        return { orbitPivot, nodeGroup, radius };
      };

      const orbitPrimary = createOrbitalAssembly(2.45, 0.012, 0.42, -0.32, 0x00e5ff);
      const orbitSecondary = createOrbitalAssembly(2.95, 0.01, -0.52, 0.45, 0x8b5cf6);
      const orbitEquatorial = createOrbitalAssembly(2.12, 0.008, 0.12, 0.14, 0x2563eb);

      nexusGroup.add(
        orbitPrimary.orbitPivot,
        orbitSecondary.orbitPivot,
        orbitEquatorial.orbitPivot
      );

      // ----------------------------------------------------------------------
      // D. ANIMATION LOOP & SMOOTH MOUSE PARALLAX
      // ----------------------------------------------------------------------
      const clock = new THREE.Clock();
      let targetRotX = 0;
      let targetRotY = 0;
      let lastReset = resetRef.current;

      const animate = () => {
        animationFrameId = requestAnimationFrame(animate);
        const elapsed = clock.getElapsedTime();
        const motionFactor = reducedMotion ? 0.15 : 1.0;
        const speedMultiplier = (boostRef.current ? 2.4 : 1.0) * motionFactor;

        // Handle view reset signal
        if (resetRef.current !== lastReset) {
          lastReset = resetRef.current;
          targetRotX = 0;
          targetRotY = 0;
        }

        // Smooth pointer parallax interpolation
        const mx = mouseRef.current?.x || 0;
        const my = mouseRef.current?.y || 0;
        const parallaxEase = reducedMotion ? 0.02 : 0.045;
        targetRotY += (mx * (reducedMotion ? 0.12 : 0.38) - targetRotY) * parallaxEase;
        targetRotX += (-my * (reducedMotion ? 0.09 : 0.28) - targetRotX) * parallaxEase;
        nexusGroup.rotation.x = targetRotX;

        // Core rotations
        innerCore.rotation.y = elapsed * 0.22 * speedMultiplier;
        innerCore.rotation.x = Math.sin(elapsed * 0.3) * 0.15;

        midShell.rotation.y = -elapsed * 0.16 * speedMultiplier;
        midShell.rotation.z = elapsed * 0.1 * speedMultiplier;

        outerShell.rotation.y = elapsed * 0.12 * speedMultiplier;
        outerShell.rotation.x = elapsed * 0.08 * speedMultiplier;

        // Subtle core breathing pulse
        const pulse = 1 + Math.sin(elapsed * 1.8) * 0.025;
        innerCore.scale.setScalar(pulse);
        corePointLight.intensity = 3.6 + Math.sin(elapsed * 2.2) * 0.6;

        // Satellite orbital motion
        const angle1 = elapsed * 0.65 * speedMultiplier;
        orbitPrimary.nodeGroup.position.set(
          Math.cos(angle1) * orbitPrimary.radius,
          0,
          Math.sin(angle1) * orbitPrimary.radius
        );

        const angle2 = -elapsed * 0.48 * speedMultiplier + 1.4;
        orbitSecondary.nodeGroup.position.set(
          Math.cos(angle2) * orbitSecondary.radius,
          0,
          Math.sin(angle2) * orbitSecondary.radius
        );

        const angle3 = elapsed * 0.82 * speedMultiplier + 3.1;
        orbitEquatorial.nodeGroup.position.set(
          Math.cos(angle3) * orbitEquatorial.radius,
          0,
          Math.sin(angle3) * orbitEquatorial.radius
        );

        // Ambient starfield drift
        distantStars.rotation.y = elapsed * 0.015;
        cyanDust.rotation.y = -elapsed * 0.035;
        cyanDust.rotation.x = Math.sin(elapsed * 0.1) * 0.05;
        violetDust.rotation.y = elapsed * 0.028;

        renderer.render(scene, camera);
      };

      animate();
      if (onSceneReady) onSceneReady();

      // Resize handler
      const handleResize = () => {
        if (!container) return;
        const w = container.clientWidth || window.innerWidth;
        const h = container.clientHeight || window.innerHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        updateCoreResponsiveOffset();
      };

      window.addEventListener('resize', handleResize);

      return () => {
        window.removeEventListener('resize', handleResize);
        cancelAnimationFrame(animationFrameId);
        if (renderer && renderer.domElement && container.contains(renderer.domElement)) {
          container.removeChild(renderer.domElement);
        }
        renderer.dispose();
      };
    } catch (err) {
      console.error('Failed to initialize NEXUS WebGL scene:', err);
      if (onSceneError) onSceneError();
    }
  }, [mouseRef, onSceneReady, onSceneError]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 w-full h-full pointer-events-none"
      aria-label="Interactive 3D NEXUS Energy Core"
    />
  );
}

// ============================================================================
// 4B. STAGE 4 POLISH HELPERS: SOUND, CURSOR, CONSTELLATION, TERMINAL & GUIDE
// ============================================================================

function createNexusSoundEngine() {
  let ctx = null;
  const ensureCtx = () => {
    if (typeof window === 'undefined') return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) ctx = new AudioCtx();
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  };

  return {
    playTone(type = 'click', enabled = false) {
      if (!enabled) return;
      try {
        const audio = ensureCtx();
        if (!audio) return;
        const now = audio.currentTime;
        const osc = audio.createOscillator();
        const gain = audio.createGain();

        if (type === 'nav') {
          osc.type = 'sine';
          osc.frequency.setValueAtTime(520, now);
          osc.frequency.exponentialRampToValueAtTime(780, now + 0.09);
          gain.gain.setValueAtTime(0.035, now);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.1);
        } else if (type === 'terminal') {
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(640, now);
          gain.gain.setValueAtTime(0.025, now);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);
        } else {
          osc.type = 'sine';
          osc.frequency.setValueAtTime(440, now);
          gain.gain.setValueAtTime(0.025, now);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);
        }

        osc.connect(gain);
        gain.connect(audio.destination);
        osc.start(now);
        osc.stop(now + 0.11);
      } catch {
        // Ignore audio errors if blocked by browser policy
      }
    },
  };
}

function CustomDesktopCursor({ enabled, reducedMotion }) {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [trail, setTrail] = useState({ x: -100, y: -100 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return;
    const isFinePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    let rafId;
    let targetX = -100;
    let targetY = -100;
    let curX = -100;
    let curY = -100;

    const onMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      setPos({ x: targetX, y: targetY });
      setVisible(true);
    };
    const onLeave = () => setVisible(false);

    const tick = () => {
      const ease = reducedMotion ? 1 : 0.18;
      curX += (targetX - curX) * ease;
      curY += (targetY - curY) * ease;
      setTrail({ x: curX, y: curY });
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(rafId);
    };
  }, [enabled, reducedMotion]);

  if (!enabled || !visible) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50 hidden md:block" aria-hidden="true">
      <div
        className="w-6 h-6 -ml-3 -mt-3 rounded-full border border-[#00E5FF]/60 transition-opacity duration-150"
        style={{ transform: `translate3d(${trail.x}px, ${trail.y}px, 0)` }}
      />
      <div
        className="w-2 h-2 -ml-1 -mt-1 -translate-y-4 rounded-full bg-[#00E5FF] shadow-[0_0_10px_#00E5FF]"
        style={{ transform: `translate3d(${pos.x}px, ${pos.y}px, 0)` }}
      />
    </div>
  );
}

function SkillsConstellationPanel({ skillsByCategory, reducedMotion, onPlaySound }) {
  const categories = Object.keys(skillsByCategory);
  const [selectedCategory, setSelectedCategory] = useState(categories[0] || 'Programming');
  const [selectedSkillId, setSelectedSkillId] = useState(null);
  const [proficiencyMap, setProficiencyMap] = useState({});

  const activeSkills = skillsByCategory[selectedCategory] || [];
  const selectedSkill =
    activeSkills.find((s) => s.id === selectedSkillId) || activeSkills[0] || null;

  const updateProficiency = (skillId, rawVal) => {
    onPlaySound('click');
    if (rawVal === '' || rawVal === null) {
      setProficiencyMap((prev) => {
        const next = { ...prev };
        delete next[skillId];
        return next;
      });
      return;
    }
    const clamped = Math.max(0, Math.min(100, Number(rawVal) || 0));
    setProficiencyMap((prev) => ({ ...prev, [skillId]: clamped }));
  };

  // Compute node positions around an ellipse for animated constellation lines
  const nodes = activeSkills.map((skill, idx) => {
    const total = Math.max(activeSkills.length, 1);
    const angle = (idx / total) * Math.PI * 2 - Math.PI / 2;
    const cx = 200 + Math.cos(angle) * 125;
    const cy = 115 + Math.sin(angle) * 72;
    return { ...skill, cx, cy };
  });

  return (
    <div className="rounded-2xl border border-white/10 bg-[#080B1A]/85 p-5 sm:p-6 text-white space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="font-mono text-[10px] tracking-[0.2em] text-[#00E5FF] uppercase">
            WORLD 02 // INTERACTIVE SKILLS CONSTELLATION
          </span>
          <h3 className="text-xl font-bold font-['Space_Grotesk'] mt-0.5">
            Technical Constellation &amp; Editable Proficiency
          </h3>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                onPlaySound('nav');
                setSelectedCategory(cat);
                setSelectedSkillId(null);
              }}
              className={`px-3 py-1.5 rounded-xl font-mono text-[11px] border transition cursor-pointer ${
                selectedCategory === cat
                  ? 'border-[#00E5FF]/60 bg-[#00E5FF]/15 text-[#00E5FF]'
                  : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Animated SVG Constellation Graph */}
      <div className="relative rounded-xl border border-white/10 bg-[#050510]/90 overflow-hidden">
        <svg viewBox="0 0 400 230" className="w-full h-56 sm:h-64 block">
          {/* Constellation edges */}
          {nodes.map((node, i) => {
            const next = nodes[(i + 1) % nodes.length];
            const cross = nodes[(i + 2) % nodes.length];
            return (
              <g key={`edges-${node.id}`}>
                <line
                  x1={node.cx}
                  y1={node.cy}
                  x2={next.cx}
                  y2={next.cy}
                  stroke="#00E5FF"
                  strokeOpacity="0.35"
                  strokeWidth="1"
                  strokeDasharray={reducedMotion ? undefined : '4 4'}
                >
                  {!reducedMotion && (
                    <animate
                      attributeName="stroke-dashoffset"
                      from="0"
                      to="16"
                      dur="3.5s"
                      repeatCount="indefinite"
                    />
                  )}
                </line>
                {nodes.length > 3 && (
                  <line
                    x1={node.cx}
                    y1={node.cy}
                    x2={cross.cx}
                    y2={cross.cy}
                    stroke="#8B5CF6"
                    strokeOpacity="0.22"
                    strokeWidth="0.8"
                  />
                )}
              </g>
            );
          })}

          {/* Skill Star Nodes */}
          {nodes.map((node) => {
            const isSelected = selectedSkill && selectedSkill.id === node.id;
            return (
              <g
                key={node.id}
                onClick={() => {
                  onPlaySound('click');
                  setSelectedSkillId(node.id);
                }}
                className="cursor-pointer"
              >
                <circle
                  cx={node.cx}
                  cy={node.cy}
                  r={isSelected ? 11 : 8}
                  fill={isSelected ? '#00E5FF' : '#8B5CF6'}
                  fillOpacity={isSelected ? 0.35 : 0.25}
                  stroke={isSelected ? '#00E5FF' : '#8B5CF6'}
                  strokeWidth="1.5"
                />
                <circle
                  cx={node.cx}
                  cy={node.cy}
                  r={3.5}
                  fill={isSelected ? '#FFFFFF' : '#00E5FF'}
                />
                <text
                  x={node.cx}
                  y={node.cy + 19}
                  textAnchor="middle"
                  fill="#E2E8F0"
                  fontSize="9.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {node.name}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Selected Skill Inspector with Unfabricated / Editable Proficiency */}
      {selectedSkill && (
        <div className="p-4 rounded-xl border border-white/10 bg-[#050510]/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="font-mono text-[10px] text-[#8B5CF6] uppercase">
              SELECTED NODE // {selectedCategory}
            </div>
            <div className="text-base font-semibold text-white mt-0.5">
              {selectedSkill.name}
            </div>
            <p className="text-xs text-slate-400 mt-0.5">{selectedSkill.note}</p>
          </div>
          <div className="flex flex-col sm:items-end gap-1.5 min-w-[210px]">
            <label className="font-mono text-[10px] text-slate-400 uppercase">
              Editable Proficiency (Unset by Default)
            </label>
            <div className="flex items-center gap-2">
              <input
                type="number"
                min={0}
                max={100}
                placeholder="Not set"
                value={proficiencyMap[selectedSkill.id] ?? ''}
                onChange={(e) => updateProficiency(selectedSkill.id, e.target.value)}
                className="w-24 px-2.5 py-1.5 rounded-lg bg-[#080B1A] border border-white/15 font-mono text-xs text-white focus:outline-none focus:border-[#00E5FF]"
              />
              <span className="font-mono text-xs text-slate-400">
                {proficiencyMap[selectedSkill.id] !== undefined
                  ? `${proficiencyMap[selectedSkill.id]}%`
                  : 'Unset (No Fabricated Score)'}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function NexusTerminalDrawer({
  isOpen,
  onClose,
  onNavigateWorld,
  onReturnPortal,
  onToggleReducedMotion,
  onToggleSound,
  onPlaySound,
}) {
  const [history, setHistory] = useState([
    {
      role: 'sys',
      text: 'NEXUS TERMINAL v4.0 — Type `help`, `worlds`, `open projects`, `open skills`, `open profile`, `open journey`, `open connect`, `portal`, `motion`, or `sound`.',
    },
  ]);
  const [input, setInput] = useState('');

  if (!isOpen) return null;

  const runCommand = (raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    onPlaySound('terminal');

    let response = `Unknown command "${raw.trim()}". Type "help" for available commands.`;
    if (cmd === 'help') {
      response =
        'Commands: help | worlds | open <profile|skills|projects|journey|connect> | portal | motion | sound | clear';
    } else if (cmd === 'clear') {
      setHistory([]);
      return;
    } else if (cmd === 'worlds') {
      response = 'Available Worlds: PROFILE, SKILLS, PROJECTS, JOURNEY, CONNECT.';
    } else if (cmd === 'portal') {
      response = 'Returning to Stage 1 Portal...';
      onReturnPortal();
    } else if (cmd === 'motion') {
      response = 'Toggled Reduced Motion preference.';
      onToggleReducedMotion();
    } else if (cmd === 'sound') {
      response = 'Toggled UI Sound preference.';
      onToggleSound();
    } else if (cmd.startsWith('open ')) {
      const target = cmd.replace('open ', '').trim().toUpperCase();
      const valid = ['PROFILE', 'SKILLS', 'PROJECTS', 'JOURNEY', 'CONNECT'];
      if (valid.includes(target)) {
        response = `Navigating to ${target} workspace...`;
        onNavigateWorld(target);
      } else {
        response = `World "${target}" not found. Try: profile, skills, projects, journey, connect.`;
      }
    }

    setHistory((prev) => [
      ...prev,
      { role: 'user', text: `> ${raw.trim()}` },
      { role: 'sys', text: response },
    ]);
  };

  return (
    <div
      className="fixed inset-0 z-40 flex items-end sm:items-center justify-center p-3 sm:p-6 bg-[#050510]/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl border border-[#00E5FF]/40 bg-[#050510]/95 shadow-[0_0_50px_rgba(0,229,255,0.18)] overflow-hidden text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-[#080B1A]">
          <div className="flex items-center gap-2 font-mono text-xs text-[#00E5FF]">
            <TerminalSquare className="w-4 h-4" />
            <span>NEXUS // COMMAND TERMINAL</span>
          </div>
          <button
            onClick={onClose}
            aria-label="Close NEXUS Terminal"
            className="p-1.5 rounded-lg border border-white/10 bg-white/5 text-slate-300 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 h-60 overflow-y-auto space-y-2 font-mono text-xs">
          {history.map((line, i) => (
            <div
              key={i}
              className={line.role === 'user' ? 'text-[#00E5FF]' : 'text-slate-300 leading-relaxed'}
            >
              {line.text}
            </div>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            runCommand(input);
            setInput('');
          }}
          className="flex items-center gap-2 p-3 border-t border-white/10 bg-[#080B1A]"
        >
          <span className="font-mono text-xs text-[#00E5FF]">$</span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type 'help' or 'open projects'..."
            aria-label="Terminal command input"
            className="flex-1 bg-transparent font-mono text-xs text-white focus:outline-none"
          />
          <button
            type="submit"
            className="px-3 py-1.5 rounded-lg bg-[#00E5FF]/15 border border-[#00E5FF]/40 text-[#00E5FF] font-mono text-xs hover:bg-[#00E5FF]/25 cursor-pointer"
          >
            Run
          </button>
        </form>
      </div>
    </div>
  );
}

function NavigationAssistantModal({ isOpen, onClose, onNavigateWorld, onReturnPortal, onPlaySound }) {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const quickDestinations = [
    { label: 'Profile & Credentials', world: 'PROFILE', hint: 'Identity, LinkedIn Learning certificates & placeholders' },
    { label: 'Skills Constellation', world: 'SKILLS', hint: 'Programming, AI/ML, Web & Tools nodes' },
    { label: 'Projects (incl. ORCA)', world: 'PROJECTS', hint: 'ORCA prototype & planned AI/ML systems' },
    { label: 'Journey Timeline', world: 'JOURNEY', hint: 'Milestones & editable timeline entries' },
    { label: 'Connect & Contact Form', world: 'CONNECT', hint: 'Links & form configuration status' },
  ];

  const handlePromptSubmit = (e) => {
    e.preventDefault();
    const q = query.toLowerCase();
    onPlaySound('nav');
    if (q.includes('skill') || q.includes('python') || q.includes('ai')) {
      onNavigateWorld('SKILLS');
      onClose();
    } else if (q.includes('orca') || q.includes('project') || q.includes('maze')) {
      onNavigateWorld('PROJECTS');
      onClose();
    } else if (q.includes('cert') || q.includes('profile') || q.includes('dwit')) {
      onNavigateWorld('PROFILE');
      onClose();
    } else if (q.includes('journey') || q.includes('time') || q.includes('history')) {
      onNavigateWorld('JOURNEY');
      onClose();
    } else if (q.includes('contact') || q.includes('email') || q.includes('connect')) {
      onNavigateWorld('CONNECT');
      onClose();
    } else if (q.includes('portal') || q.includes('home')) {
      onReturnPortal();
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center p-4 bg-[#050510]/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-[#8B5CF6]/40 bg-[#080B1A]/95 p-6 text-white shadow-[0_0_50px_rgba(139,92,246,0.2)] space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[#8B5CF6]/15 border border-[#8B5CF6]/40 text-[#c4b5fd]">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base font-['Space_Grotesk']">
                NEXUS Guided Navigation Assistant
              </h3>
              <p className="font-mono text-[10px] text-amber-300/90">
                Guided portfolio navigator only — no external AI model or LLM API is connected.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close Navigation Assistant"
            className="p-1.5 rounded-lg border border-white/10 bg-white/5 text-slate-300 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handlePromptSubmit} className="flex gap-2">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Where do you want to go? (e.g., ORCA, skills, certificates)"
            className="flex-1 px-3 py-2 rounded-xl bg-[#050510] border border-white/15 text-xs text-white focus:outline-none focus:border-[#00E5FF]"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#00E5FF] text-[#050510] font-semibold text-xs hover:brightness-110 cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Go</span>
          </button>
        </form>

        <div className="grid grid-cols-1 gap-2">
          {quickDestinations.map((dest) => (
            <button
              key={dest.world}
              onClick={() => {
                onPlaySound('nav');
                onNavigateWorld(dest.world);
                onClose();
              }}
              className="flex items-center justify-between p-3 rounded-xl border border-white/10 bg-[#050510]/70 hover:border-[#00E5FF]/45 text-left transition cursor-pointer"
            >
              <div>
                <div className="text-xs font-semibold text-white">{dest.label}</div>
                <div className="text-[11px] text-slate-400">{dest.hint}</div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#00E5FF] shrink-0" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 5. STAGE 2 & 3 PLANETS CONFIGURATION + INTERACTIVE 3D GALAXY CANVAS
// ============================================================================

const PLANETS_DATA = [
  {
    id: 'PROFILE',
    code: '01',
    name: 'PROFILE',
    subtitle: 'Identity, Education & Philosophy',
    color: '#00E5FF',
    orbitRadius: 3.1,
    orbitSpeed: 0.34,
    initialAngle: 0.4,
    size: 0.42,
  },
  {
    id: 'SKILLS',
    code: '02',
    name: 'SKILLS',
    subtitle: 'Interactive Technical Constellation',
    color: '#8B5CF6',
    orbitRadius: 4.3,
    orbitSpeed: 0.26,
    initialAngle: 1.7,
    size: 0.46,
  },
  {
    id: 'PROJECTS',
    code: '03',
    name: 'PROJECTS',
    subtitle: 'ORCA & AI/ML Engineering Lab',
    color: '#2563EB',
    orbitRadius: 5.5,
    orbitSpeed: 0.21,
    initialAngle: 3.0,
    size: 0.52,
  },
  {
    id: 'JOURNEY',
    code: '04',
    name: 'JOURNEY',
    subtitle: 'Milestones & Learning Timeline',
    color: '#38BDF8',
    orbitRadius: 6.7,
    orbitSpeed: 0.17,
    initialAngle: 4.3,
    size: 0.44,
  },
  {
    id: 'CONNECT',
    code: '05',
    name: 'CONNECT',
    subtitle: 'Links & Transmission Interface',
    color: '#2DD4BF',
    orbitRadius: 7.9,
    orbitSpeed: 0.14,
    initialAngle: 5.5,
    size: 0.42,
  },
];

function NexusGalaxyCanvas({
  selectedPlanetId,
  hoveredPlanetId,
  onSelectPlanet,
  onHoverPlanet,
  reducedMotion,
  mouseRef,
}) {
  const containerRef = useRef(null);
  const [labelPositions, setLabelPositions] = useState([]);
  const selectedRef = useRef(selectedPlanetId);
  const hoveredRef = useRef(hoveredPlanetId);
  const reducedRef = useRef(reducedMotion);

  useEffect(() => {
    selectedRef.current = selectedPlanetId;
  }, [selectedPlanetId]);

  useEffect(() => {
    hoveredRef.current = hoveredPlanetId;
  }, [hoveredPlanetId]);

  useEffect(() => {
    reducedRef.current = reducedMotion;
  }, [reducedMotion]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer;
    let frameId;

    try {
      const scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2(0x050510, 0.015);

      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || window.innerHeight;
      const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 250);
      camera.position.set(0, 7.5, 16.5);

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      container.appendChild(renderer.domElement);

      // Lights
      scene.add(new THREE.AmbientLight(0x334155, 1.8));
      const sunLight = new THREE.PointLight(0x00e5ff, 4.5, 45);
      scene.add(sunLight);
      const rimLight = new THREE.PointLight(0x8b5cf6, 3.0, 45);
      rimLight.position.set(-10, 8, -10);
      scene.add(rimLight);

      // Starfield
      const starGeo = new THREE.BufferGeometry();
      const starCount = 1600;
      const starPos = new Float32Array(starCount * 3);
      for (let i = 0; i < starCount; i++) {
        const r = 22 + Math.random() * 75;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        starPos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
        starPos[i * 3 + 2] = r * Math.cos(phi);
      }
      starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
      const stars = new THREE.Points(
        starGeo,
        new THREE.PointsMaterial({ color: 0xe2e8f0, size: 0.11, transparent: true, opacity: 0.75 })
      );
      scene.add(stars);

      // Central NEXUS Star
      const coreMesh = new THREE.Mesh(
        new THREE.IcosahedronGeometry(1.15, 3),
        new THREE.MeshStandardMaterial({
          color: 0x0f172a,
          emissive: 0x00e5ff,
          emissiveIntensity: 1.4,
          roughness: 0.25,
        })
      );
      const coreWire = new THREE.Mesh(
        new THREE.IcosahedronGeometry(1.42, 1),
        new THREE.MeshBasicMaterial({
          color: 0x8b5cf6,
          wireframe: true,
          transparent: true,
          opacity: 0.45,
        })
      );
      scene.add(coreMesh, coreWire);

      // Build Planets & Orbital Rings
      const planetObjects = PLANETS_DATA.map((p) => {
        const colorInt = new THREE.Color(p.color).getHex();

        // Orbit Path
        const orbitGeo = new THREE.RingGeometry(p.orbitRadius - 0.02, p.orbitRadius + 0.02, 128);
        const orbitMat = new THREE.MeshBasicMaterial({
          color: colorInt,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.25,
        });
        const orbitRing = new THREE.Mesh(orbitGeo, orbitMat);
        orbitRing.rotation.x = Math.PI / 2;
        scene.add(orbitRing);

        // Planet Group
        const group = new THREE.Group();
        const mesh = new THREE.Mesh(
          new THREE.SphereGeometry(p.size, 32, 32),
          new THREE.MeshStandardMaterial({
            color: 0x0b132b,
            emissive: colorInt,
            emissiveIntensity: 0.85,
            roughness: 0.35,
            metalness: 0.6,
          })
        );
        mesh.userData = { planetId: p.id };

        const shell = new THREE.Mesh(
          new THREE.IcosahedronGeometry(p.size * 1.24, 1),
          new THREE.MeshBasicMaterial({
            color: colorInt,
            wireframe: true,
            transparent: true,
            opacity: 0.38,
          })
        );

        const planetRing = new THREE.Mesh(
          new THREE.TorusGeometry(p.size * 1.58, 0.015, 12, 64),
          new THREE.MeshBasicMaterial({
            color: colorInt,
            transparent: true,
            opacity: 0.5,
          })
        );
        planetRing.rotation.x = Math.PI / 2.6;

        group.add(mesh, shell, planetRing);
        scene.add(group);

        return {
          data: p,
          group,
          mesh,
          shell,
          orbitMat,
          angle: p.initialAngle,
        };
      });

      // Raycaster for hover & click
      const raycaster = new THREE.Raycaster();
      const pointer = new THREE.Vector2();

      const updatePointer = (e) => {
        const rect = renderer.domElement.getBoundingClientRect();
        pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      };

      const handlePointerMove = (e) => {
        updatePointer(e);
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(planetObjects.map((o) => o.mesh));
        const hitId = hits.length > 0 ? hits[0].object.userData.planetId : null;
        renderer.domElement.style.cursor = hitId ? 'pointer' : 'grab';
        if (hitId !== hoveredRef.current && onHoverPlanet) {
          onHoverPlanet(hitId);
        }
      };

      const handlePointerClick = (e) => {
        updatePointer(e);
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(planetObjects.map((o) => o.mesh));
        if (hits.length > 0 && onSelectPlanet) {
          onSelectPlanet(hits[0].object.userData.planetId);
        }
      };

      renderer.domElement.addEventListener('pointermove', handlePointerMove);
      renderer.domElement.addEventListener('click', handlePointerClick);

      const clock = new THREE.Clock();
      const currentLookAt = new THREE.Vector3(0, 0, 0);
      const targetLookAt = new THREE.Vector3(0, 0, 0);
      const targetCamPos = new THREE.Vector3(0, 7.5, 16.5);
      let labelTick = 0;

      const animate = () => {
        frameId = requestAnimationFrame(animate);
        const dt = Math.min(clock.getDelta(), 0.05);
        const elapsed = clock.getElapsedTime();
        const motionScale = reducedRef.current ? 0.15 : 1.0;

        coreMesh.rotation.y = elapsed * 0.25 * motionScale;
        coreWire.rotation.y = -elapsed * 0.18 * motionScale;
        stars.rotation.y = elapsed * 0.01 * motionScale;

        let focusedObj = null;

        planetObjects.forEach((obj) => {
          const isSelected = selectedRef.current === obj.data.id;
          const isHovered = hoveredRef.current === obj.data.id;

          if (!isSelected && !isHovered) {
            obj.angle += obj.data.orbitSpeed * dt * motionScale;
          }

          const x = Math.cos(obj.angle) * obj.data.orbitRadius;
          const z = Math.sin(obj.angle) * obj.data.orbitRadius;
          obj.group.position.set(x, 0, z);

          obj.mesh.rotation.y += 0.6 * dt * motionScale;
          obj.shell.rotation.y -= 0.45 * dt * motionScale;

          const targetScale = isSelected ? 1.38 : isHovered ? 1.24 : 1.0;
          obj.group.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.12);
          obj.orbitMat.opacity = isSelected || isHovered ? 0.65 : 0.24;

          if (isSelected) focusedObj = obj;
        });

        // Camera smooth focus transition
        const mx = mouseRef.current?.x || 0;
        const my = mouseRef.current?.y || 0;

        if (focusedObj) {
          const pPos = focusedObj.group.position;
          targetLookAt.set(pPos.x, 0.2, pPos.z);
          targetCamPos.set(pPos.x * 0.72, 2.35, pPos.z + 3.6);
        } else {
          targetLookAt.set(0, 0, 0);
          targetCamPos.set(
            mx * (reducedRef.current ? 0.4 : 1.8),
            7.4 - my * (reducedRef.current ? 0.3 : 1.1),
            16.5
          );
        }

        camera.position.lerp(targetCamPos, 0.06);
        currentLookAt.lerp(targetLookAt, 0.08);
        camera.lookAt(currentLookAt);

        renderer.render(scene, camera);

        // Project 3D positions to screen labels every 2 frames for smooth HUD tags
        labelTick++;
        if (labelTick % 2 === 0) {
          const w = container.clientWidth || window.innerWidth;
          const h = container.clientHeight || window.innerHeight;
          const projected = planetObjects.map((obj) => {
            const vec = obj.group.position.clone();
            vec.y += obj.data.size + 0.45;
            vec.project(camera);
            return {
              id: obj.data.id,
              code: obj.data.code,
              name: obj.data.name,
              color: obj.data.color,
              x: (vec.x * 0.5 + 0.5) * w,
              y: (-vec.y * 0.5 + 0.5) * h,
              visible: vec.z < 1,
            };
          });
          setLabelPositions(projected);
        }
      };

      animate();

      const handleResize = () => {
        if (!container) return;
        const w = container.clientWidth || window.innerWidth;
        const h = container.clientHeight || window.innerHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener('resize', handleResize);

      return () => {
        window.removeEventListener('resize', handleResize);
        renderer.domElement.removeEventListener('pointermove', handlePointerMove);
        renderer.domElement.removeEventListener('click', handlePointerClick);
        cancelAnimationFrame(frameId);
        if (renderer.domElement && container.contains(renderer.domElement)) {
          container.removeChild(renderer.domElement);
        }
        renderer.dispose();
      };
    } catch (err) {
      console.error('Galaxy WebGL error:', err);
    }
  }, [mouseRef, onHoverPlanet, onSelectPlanet]);

  return (
    <div className="fixed inset-0 w-full h-full">
      <div ref={containerRef} className="w-full h-full" />
      {/* Floating Screen-Space Planet Labels */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {labelPositions.map(
          (lbl) =>
            lbl.visible && (
              <button
                key={lbl.id}
                onClick={() => onSelectPlanet(lbl.id)}
                style={{
                  transform: `translate3d(${lbl.x}px, ${lbl.y}px, 0) translate(-50%, -100%)`,
                  borderColor:
                    selectedPlanetId === lbl.id || hoveredPlanetId === lbl.id
                      ? lbl.color
                      : 'rgba(255,255,255,0.16)',
                }}
                className="pointer-events-auto absolute top-0 left-0 px-2.5 py-1 rounded-full bg-[#080B1A]/85 backdrop-blur-md border font-mono text-[10px] tracking-wider text-white shadow-lg hover:scale-105 transition-transform cursor-pointer"
              >
                <span style={{ color: lbl.color }}>{lbl.code}</span> // {lbl.name}
              </button>
            )
        )}
      </div>
    </div>
  );
}

// ============================================================================
// 6. STAGE 3 PORTFOLIO WORLD WORKSPACES (PROFILE, SKILLS, PROJECTS, JOURNEY, CONNECT)
// ============================================================================

function ProfileWorldSection({ onPlaySound }) {
  const [profileFields, setProfileFields] = useState({
    aboutMe: PROFILE_DATA.aboutDetailed,
    programmingAndTools:
      'Strong proficiency in Python (with NumPy & Pandas); solid experience in C (a little less than Python); comfortable using low-level GitHub and VS Code workflows.',
    aiMlFocus:
      'Machine Learning, Reinforcement Learning (Q-Learning), Neural Networks, Data Analysis, and AI Tools & Claude workflows.',
    ambitionAndGoals:
      'Ambitious learner focused on continuous growth, shipping real AI/ML projects, and building intelligent systems.',
  });
  const [editing, setEditing] = useState(false);

  return (
    <div className="space-y-6 text-white">
      <div className="rounded-2xl border border-[#00E5FF]/30 bg-[#080B1A]/90 p-6 sm:p-8 backdrop-blur-xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="font-mono text-[11px] tracking-[0.22em] text-[#00E5FF] uppercase">
              WORLD 01 // ABOUT ME, IDENTITY &amp; CREDENTIALS
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-['Space_Grotesk'] mt-1">
              ABOUT ME — BEHIND THE CODE
            </h2>
          </div>
          <button
            onClick={() => {
              onPlaySound('click');
              setEditing((prev) => !prev);
            }}
            className="px-3.5 py-2 rounded-xl border border-[#00E5FF]/40 bg-[#00E5FF]/10 text-[#00E5FF] font-mono text-xs hover:bg-[#00E5FF]/20 cursor-pointer"
          >
            {editing ? 'Save Profile Fields' : 'Edit About Me Details'}
          </button>
        </div>

        {/* Portrait + Detailed About Me */}
        <div className="mt-5 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          <div className="md:col-span-4">
            <div className="rounded-2xl overflow-hidden border border-[#00E5FF]/35 bg-[#050510] shadow-[0_0_25px_rgba(0,229,255,0.12)]">
              <img
                src={PROFILE_DATA.portraitUrl}
                alt="Dwit Someshwar portrait"
                className="w-full h-72 object-cover object-top block"
              />
              <div className="p-3 border-t border-white/10 bg-[#080B1A]">
                <div className="text-sm font-bold text-white">{PROFILE_DATA.name}</div>
                <div className="font-mono text-[10px] text-[#00E5FF] mt-0.5">
                  AMBITIOUS LEARNER // AI &amp; ML
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-8 space-y-4">
            <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
              {PROFILE_DATA.intro}
            </p>

            <div className="grid grid-cols-1 gap-3.5">
              {[
                { key: 'aboutMe', label: 'ABOUT ME (FULL OVERVIEW)' },
                { key: 'programmingAndTools', label: 'PYTHON (NUMPY & PANDAS), C, LOW-LEVEL GITHUB & VS CODE' },
                { key: 'aiMlFocus', label: 'AI & MACHINE LEARNING TOPICS' },
                { key: 'ambitionAndGoals', label: 'AMBITIOUS LEARNER & GOALS' },
              ].map((item) => (
                <div
                  key={item.key}
                  className="p-4 rounded-xl border border-white/10 bg-[#050510]/80 space-y-1.5"
                >
                  <div className="font-mono text-[10px] tracking-widest text-[#8B5CF6]">
                    {item.label}
                  </div>
                  {editing ? (
                    <textarea
                      rows={2}
                      value={profileFields[item.key]}
                      onChange={(e) =>
                        setProfileFields((prev) => ({ ...prev, [item.key]: e.target.value }))
                      }
                      className="w-full rounded-lg bg-[#080B1A] border border-white/15 p-2 text-xs text-white focus:outline-none focus:border-[#00E5FF]"
                    />
                  ) : (
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {profileFields[item.key]}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Verified & Flagged Certifications */}
      <div className="rounded-2xl border border-white/10 bg-[#080B1A]/90 p-6 backdrop-blur-xl space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <span className="font-mono text-[10px] tracking-[0.2em] text-[#00E5FF] uppercase">
              VERIFIED &amp; AUDITED RECORDS
            </span>
            <h3 className="text-xl font-bold font-['Space_Grotesk']">
              Certifications &amp; Course Completions
            </h3>
          </div>
          <Award className="w-5 h-5 text-[#00E5FF]" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CERTIFICATIONS_DATA.map((cert) => (
            <div
              key={cert.id}
              className={`p-4 rounded-xl border ${
                cert.verified
                  ? 'border-emerald-400/25 bg-[#050510]/85'
                  : 'border-amber-400/35 bg-amber-950/15'
              } space-y-2`}
            >
              <div className="flex items-start justify-between gap-2">
                <h4 className="font-semibold text-sm text-white">{cert.title}</h4>
                <span
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-mono text-[10px] shrink-0 ${
                    cert.verified
                      ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/30'
                      : 'bg-amber-500/15 text-amber-300 border border-amber-400/30'
                  }`}
                >
                  {cert.verified ? (
                    <CheckCircle2 className="w-3 h-3" />
                  ) : (
                    <AlertTriangle className="w-3 h-3" />
                  )}
                  {cert.verified ? 'Verified' : 'Flagged'}
                </span>
              </div>
              <div className="text-xs text-slate-400">
                Issuer: <span className="text-slate-200">{cert.issuer}</span>
              </div>
              <div className="text-xs text-slate-400">
                Recipient: <span className="text-slate-200">{cert.recipient}</span> ·{' '}
                {cert.completedDate}
              </div>
              <p className="text-[11px] text-slate-400">{cert.note}</p>
              <div className="font-mono text-[10px] text-slate-500 break-all">
                ID: {cert.certificateId}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProjectsWorldSection({ onPlaySound }) {
  const [filter, setFilter] = useState('ALL');
  const [expandedId, setExpandedId] = useState('reinforce-ai');

  const filteredProjects = PROJECTS_DATA.filter((proj) => {
    if (filter === 'ALL') return true;
    if (filter === 'PROTOTYPE') return proj.featured;
    if (filter === 'PLANNED') return !proj.featured;
    return true;
  });

  return (
    <div className="space-y-6 text-white">
      <div className="rounded-2xl border border-[#2563EB]/35 bg-[#080B1A]/90 p-6 backdrop-blur-xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="font-mono text-[11px] tracking-[0.2em] text-[#00E5FF] uppercase">
              WORLD 03 // PROJECT CONSTELLATION
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-['Space_Grotesk'] mt-1">
              Engineering Systems &amp; AI/ML Lab
            </h2>
          </div>

          <div className="flex gap-1.5">
            {[
              { id: 'ALL', label: `All (${PROJECTS_DATA.length})` },
              { id: 'PROTOTYPE', label: 'Active / Built (2)' },
              { id: 'PLANNED', label: 'Planned (1)' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  onPlaySound('click');
                  setFilter(tab.id);
                }}
                className={`px-3 py-1.5 rounded-xl font-mono text-xs border transition cursor-pointer ${
                  filter === tab.id
                    ? 'border-[#00E5FF]/60 bg-[#00E5FF]/15 text-[#00E5FF]'
                    : 'border-white/10 bg-white/5 text-slate-300 hover:border-white/25'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <p className="mt-2 text-xs text-slate-400">
          Truthful status tracking: deployed/built systems include verified links; planned projects remain clearly labeled.
        </p>

        {filteredProjects.length === 0 ? (
          <div className="mt-6 p-8 rounded-xl border border-dashed border-white/15 text-center text-sm text-slate-400">
            No projects match the active filter.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 mt-6">
            {filteredProjects.map((project) => {
              const Icon = project.icon || Code2;
              const isExpanded = expandedId === project.id;
              return (
                <div
                  key={project.id}
                  className={`rounded-2xl border p-5 transition ${
                    project.featured
                      ? 'border-[#00E5FF]/40 bg-[#050510]/90 shadow-[0_0_30px_rgba(0,229,255,0.08)]'
                      : 'border-white/10 bg-[#050510]/80'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <div className="p-2.5 rounded-xl bg-[#2563EB]/15 border border-[#2563EB]/40 text-[#00E5FF] mt-0.5">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-mono text-[10px] tracking-widest text-[#8B5CF6] uppercase">
                          {project.context}
                        </div>
                        <h3 className="text-lg font-bold text-white mt-0.5">{project.title}</h3>
                      </div>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-[10px] self-start ${
                        project.featured
                          ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/35'
                          : 'bg-amber-500/15 text-amber-300 border border-amber-400/35'
                      }`}
                    >
                      {project.featured ? (
                        <FileCheck2 className="w-3.5 h-3.5" />
                      ) : (
                        <Clock className="w-3.5 h-3.5" />
                      )}
                      {project.status}
                    </span>
                  </div>

                  <p className="mt-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {project.summary}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-0.5 rounded-md bg-white/5 border border-white/10 font-mono text-[11px] text-[#00E5FF]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-3 p-2.5 rounded-lg bg-white/[0.03] border border-white/10 text-[11px] text-slate-400">
                    {project.truthfulnessNote}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/10">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-slate-300">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-white/15 bg-white/5 hover:border-[#00E5FF]/50 text-[#00E5FF]"
                        >
                          <span>GitHub</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      )}
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-emerald-400/35 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300"
                        >
                          <span>Launch Live App</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      ) : (
                        <span className="px-2.5 py-1 rounded-lg border border-white/10 bg-white/[0.02] text-slate-400">
                          Live Demo: {project.featured ? 'Bundled HTML Prototype' : 'Not yet deployed'}
                        </span>
                      )}
                    </div>

                    <button
                      onClick={() => {
                        onPlaySound('click');
                        setExpandedId(isExpanded ? null : project.id);
                      }}
                      className="inline-flex items-center gap-1 font-mono text-xs text-[#00E5FF] hover:underline cursor-pointer"
                    >
                      <span>{isExpanded ? 'Hide Details' : 'Inspect Architecture'}</span>
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </button>
                  </div>

                  {isExpanded && (
                    <div className="mt-3 pt-3 border-t border-white/10 space-y-2 text-xs text-slate-300">
                      <div className="font-mono text-[10px] text-[#8B5CF6] uppercase">
                        KEY CAPABILITIES &amp; ARCHITECTURE
                      </div>
                      <ul className="list-disc list-inside space-y-1 text-slate-300">
                        {project.capabilities.map((cap, idx) => (
                          <li key={idx}>{cap}</li>
                        ))}
                      </ul>
                      <div className="text-[11px] text-slate-400 pt-1">
                        Backend / Environment Note: {project.plannedBackend}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

function JourneyWorldSection({ onPlaySound }) {
  const [milestones, setMilestones] = useState([
    {
      id: 'edu-placeholder',
      period: '[Editable Date]',
      title: 'Education & Academic Foundation',
      detail: '[Placeholder — Add your school/university degree and computer science coursework]',
      verified: false,
    },
    {
      id: 'prog-start',
      period: '[Editable Date]',
      title: 'Beginning of Programming',
      detail: 'Started programming fundamentals in C and Python, building core algorithmic thinking.',
      verified: false,
    },
    ...JOURNEY_MILESTONES_DATA,
    {
      id: 'future-goals',
      period: 'Roadmap',
      title: 'Future AI/ML Engineering Goals',
      detail: 'Building and deploying verified Reinforcement Learning, Neural Network, and ML Analytics systems.',
      verified: false,
    },
  ]);
  const [editingId, setEditingId] = useState(null);

  const updateItem = (id, field, value) => {
    setMilestones((prev) =>
      prev.map((m) => (m.id === id ? { ...m, [field]: value } : m))
    );
  };

  return (
    <div className="rounded-2xl border border-[#38BDF8]/30 bg-[#080B1A]/90 p-6 sm:p-8 backdrop-blur-xl text-white space-y-6">
      <div>
        <span className="font-mono text-[11px] tracking-[0.2em] text-[#00E5FF] uppercase">
          WORLD 04 // CHRONO TIMELINE
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold font-['Space_Grotesk'] mt-1">
          Journey &amp; Technical Milestones
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          Verified completion dates from uploaded records are preserved; placeholder entries can be edited inline.
        </p>
      </div>

      <div className="relative border-l border-[#00E5FF]/35 ml-3 pl-6 space-y-5">
        {milestones.map((item) => {
          const isEditing = editingId === item.id;
          return (
            <div
              key={item.id}
              className="relative p-4 rounded-xl border border-white/10 bg-[#050510]/85 space-y-2"
            >
              <span className="absolute -left-[31px] top-5 w-3 h-3 rounded-full bg-[#00E5FF] shadow-[0_0_10px_#00E5FF]" />
              <div className="flex flex-wrap items-center justify-between gap-2">
                {isEditing ? (
                  <input
                    type="text"
                    value={item.period}
                    onChange={(e) => updateItem(item.id, 'period', e.target.value)}
                    className="px-2 py-1 rounded bg-[#080B1A] border border-white/20 font-mono text-xs text-[#00E5FF]"
                  />
                ) : (
                  <span className="font-mono text-xs text-[#00E5FF]">{item.period}</span>
                )}

                <button
                  onClick={() => {
                    onPlaySound('click');
                    setEditingId(isEditing ? null : item.id);
                  }}
                  className="font-mono text-[11px] text-slate-400 hover:text-[#00E5FF] cursor-pointer"
                >
                  {isEditing ? 'Done' : 'Edit Entry'}
                </button>
              </div>

              {isEditing ? (
                <div className="space-y-2">
                  <input
                    type="text"
                    value={item.title}
                    onChange={(e) => updateItem(item.id, 'title', e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded bg-[#080B1A] border border-white/20 text-sm font-semibold text-white"
                  />
                  <textarea
                    rows={2}
                    value={item.detail}
                    onChange={(e) => updateItem(item.id, 'detail', e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded bg-[#080B1A] border border-white/20 text-xs text-slate-300"
                  />
                </div>
              ) : (
                <>
                  <h3 className="text-base font-bold text-white">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{item.detail}</p>
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ConnectWorldSection({ onPlaySound }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [feedback, setFeedback] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    onPlaySound('nav');
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setFeedback({
        type: 'error',
        text: 'Please complete Name, Email, and Message before submitting.',
      });
      return;
    }
    setFeedback({
      type: 'config',
      text: `Form validated locally, but NO live backend or email relay API is configured yet. Message was NOT externally delivered — you can reach Dwit Someshwar directly at ${CONTACT_INFO_DATA.email}.`,
    });
  };

  return (
    <div className="rounded-2xl border border-[#2DD4BF]/35 bg-[#080B1A]/90 p-6 sm:p-8 backdrop-blur-xl text-white space-y-6">
      <div>
        <span className="font-mono text-[11px] tracking-[0.22em] text-[#00E5FF] uppercase">
          WORLD 05 // COMMUNICATION ARRAY
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold font-['Space_Grotesk'] mt-1">
          LET&apos;S BUILD SOMETHING INTELLIGENT.
        </h2>
        <p className="text-xs sm:text-sm text-slate-300 mt-1">
          Direct contact channels and links for {CONTACT_INFO_DATA.name}.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <a
          href={`mailto:${CONTACT_INFO_DATA.email}`}
          className="p-3.5 rounded-xl border border-white/10 hover:border-[#00E5FF]/50 bg-[#050510]/80 space-y-1 transition"
        >
          <div className="font-mono text-[10px] text-[#00E5FF]">EMAIL</div>
          <div className="text-xs text-slate-200 break-all">{CONTACT_INFO_DATA.email}</div>
        </a>
        <a
          href={CONTACT_INFO_DATA.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="p-3.5 rounded-xl border border-white/10 hover:border-[#00E5FF]/50 bg-[#050510]/80 space-y-1 transition"
        >
          <div className="font-mono text-[10px] text-[#00E5FF]">GITHUB</div>
          <div className="text-xs text-slate-200 break-all">{CONTACT_INFO_DATA.githubUrl}</div>
        </a>
        <a
          href={CONTACT_INFO_DATA.linkedinUrl}
          target="_blank"
          rel="noreferrer"
          className="p-3.5 rounded-xl border border-white/10 hover:border-[#00E5FF]/50 bg-[#050510]/80 space-y-1 transition"
        >
          <div className="font-mono text-[10px] text-[#00E5FF]">LINKEDIN</div>
          <div className="text-xs text-slate-200 break-all">{CONTACT_INFO_DATA.linkedinUrl}</div>
        </a>
        <a
          href={CONTACT_INFO_DATA.xUrl}
          target="_blank"
          rel="noreferrer"
          className="p-3.5 rounded-xl border border-white/10 hover:border-[#00E5FF]/50 bg-[#050510]/80 space-y-1 transition"
        >
          <div className="font-mono text-[10px] text-[#00E5FF]">X (TWITTER)</div>
          <div className="text-xs text-slate-200 break-words">{CONTACT_INFO_DATA.xHandle}</div>
        </a>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 max-w-2xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-mono text-[11px] text-slate-300 mb-1">NAME</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
              placeholder="Your name"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#050510] border border-white/15 text-xs sm:text-sm text-white focus:outline-none focus:border-[#00E5FF]"
            />
          </div>
          <div>
            <label className="block font-mono text-[11px] text-slate-300 mb-1">EMAIL</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
              placeholder="you@example.com"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#050510] border border-white/15 text-xs sm:text-sm text-white focus:outline-none focus:border-[#00E5FF]"
            />
          </div>
        </div>

        <div>
          <label className="block font-mono text-[11px] text-slate-300 mb-1">MESSAGE</label>
          <textarea
            rows={4}
            value={form.message}
            onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
            placeholder="Describe your AI/ML idea, collaboration, or inquiry..."
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#050510] border border-white/15 text-xs sm:text-sm text-white focus:outline-none focus:border-[#00E5FF]"
          />
        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#00E5FF] to-[#2563EB] text-[#050510] font-bold text-xs sm:text-sm hover:brightness-110 cursor-pointer"
        >
          <Send className="w-4 h-4" />
          <span>Transmit Message</span>
        </button>

        {feedback && (
          <div
            className={`p-3.5 rounded-xl border text-xs leading-relaxed ${
              feedback.type === 'error'
                ? 'border-rose-500/40 bg-rose-950/25 text-rose-200'
                : 'border-amber-400/40 bg-amber-950/25 text-amber-200'
            }`}
          >
            {feedback.text}
          </div>
        )}
      </form>
    </div>
  );
}

// ============================================================================
// 7. MAIN APPLICATION ROOT (DEFAULT EXPORT)
// ============================================================================

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [webglSupported] = useState(() => detectWebGLSupport());
  const [webglFailed, setWebglFailed] = useState(false);

  // Environment state: 'portal' | 'galaxy' | 'world'
  const [viewMode, setViewMode] = useState('portal');
  const [selectedPlanetId, setSelectedPlanetId] = useState(null);
  const [hoveredPlanetId, setHoveredPlanetId] = useState(null);

  // Controls & Stage 4/5 Polish state
  const [boostOrbit, setBoostOrbit] = useState(false);
  const [resetSignal, setResetSignal] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return false;
  });
  const [soundEnabled, setSoundEnabled] = useState(false); // Never autoplays
  const [cursorEnabled, setCursorEnabled] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);

  const mouseRef = useRef({ x: 0, y: 0 });
  const [telemetry, setTelemetry] = useState({ x: '0.00', y: '0.00' });
  const soundEngine = useMemo(() => createNexusSoundEngine(), []);

  const playSound = (type) => {
    soundEngine.playTone(type, soundEnabled);
  };

  // Boot sequence loader
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 850);
    return () => clearTimeout(timer);
  }, []);

  // Listen to OS prefers-reduced-motion
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (e) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  // Global keyboard Escape handler
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (terminalOpen) setTerminalOpen(false);
        else if (guideOpen) setGuideOpen(false);
        else if (viewMode === 'world') setViewMode('galaxy');
        else if (selectedPlanetId) setSelectedPlanetId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [terminalOpen, guideOpen, viewMode, selectedPlanetId]);

  // Pointer parallax tracking
  const handlePointerMove = (e) => {
    const nx = (e.clientX / window.innerWidth) * 2 - 1;
    const ny = (e.clientY / window.innerHeight) * 2 - 1;
    mouseRef.current = { x: nx, y: ny };
    setTelemetry({ x: nx.toFixed(2), y: ny.toFixed(2) });
  };

  const navigateToWorld = (planetId) => {
    playSound('nav');
    setSelectedPlanetId(planetId);
    setViewMode('world');
  };

  const enterUniverse = () => {
    playSound('nav');
    setSelectedPlanetId(null);
    setViewMode('galaxy');
  };

  const returnToPortal = () => {
    playSound('nav');
    setSelectedPlanetId(null);
    setViewMode('portal');
  };

  const selectedPlanetObj =
    PLANETS_DATA.find((p) => p.id === selectedPlanetId) || null;

  return (
    <div
      onPointerMove={handlePointerMove}
      className="relative min-h-screen w-full overflow-x-hidden bg-[#050510] text-white selection:bg-[#00E5FF] selection:text-[#050510]"
    >
      {/* Boot Loader */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050510] text-white"
          >
            <div className="w-14 h-14 rounded-2xl border border-[#00E5FF]/50 bg-[#080B1A] flex items-center justify-center shadow-[0_0_30px_rgba(0,229,255,0.3)] mb-4">
              <Orbit className="w-7 h-7 text-[#00E5FF] animate-spin" />
            </div>
            <div className="font-mono text-xs tracking-[0.28em] text-[#00E5FF]">
              INITIALIZING NEXUS CORE...
            </div>
            <div className="font-mono text-[10px] text-slate-400 mt-1.5">
              {THEME_CONFIG.stage.statusText}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Optional Fine-Pointer Desktop Cursor */}
      <CustomDesktopCursor enabled={cursorEnabled} reducedMotion={reducedMotion} />

      {/* 3D Background Canvas (Portal vs Galaxy) */}
      {webglSupported && !webglFailed ? (
        <SceneErrorBoundary
          fallback={<CosmicCoreFallback mouseOffset={mouseRef.current} />}
        >
          {viewMode === 'portal' ? (
            <NexusPortalCanvas
              mouseRef={mouseRef}
              boostOrbit={boostOrbit}
              resetSignal={resetSignal}
              reducedMotion={reducedMotion}
              onSceneError={() => setWebglFailed(true)}
            />
          ) : (
            <NexusGalaxyCanvas
              selectedPlanetId={selectedPlanetId}
              hoveredPlanetId={hoveredPlanetId}
              onSelectPlanet={(id) => {
                playSound('click');
                setSelectedPlanetId(id);
                if (viewMode === 'world') setViewMode('world');
              }}
              onHoverPlanet={setHoveredPlanetId}
              reducedMotion={reducedMotion}
              mouseRef={mouseRef}
            />
          )}
        </SceneErrorBoundary>
      ) : (
        <CosmicCoreFallback mouseOffset={mouseRef.current} />
      )}

      {/* Top Navigation & Stage 4/5 Telemetry HUD */}
      <header className="relative z-30 flex flex-wrap items-center justify-between gap-3 px-4 sm:px-8 py-4 border-b border-white/10 bg-[#050510]/65 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <button
            onClick={returnToPortal}
            className="flex items-center gap-2.5 text-left cursor-pointer group"
          >
            <div className="w-9 h-9 rounded-xl border border-[#00E5FF]/40 bg-[#080B1A] flex items-center justify-center text-[#00E5FF] group-hover:border-[#00E5FF] transition">
              <Orbit className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold tracking-[0.2em] text-sm text-white">
                {PROFILE_DATA.brand}
              </div>
              <div className="font-mono text-[9px] tracking-widest text-[#00E5FF]">
                {THEME_CONFIG.stage.version}
              </div>
            </div>
          </button>

          {viewMode !== 'portal' && (
            <div className="hidden sm:flex items-center gap-1.5 ml-2 pl-3 border-l border-white/15">
              <button
                onClick={returnToPortal}
                className="px-2.5 py-1 rounded-lg font-mono text-[11px] text-slate-300 hover:text-white hover:bg-white/5 cursor-pointer"
              >
                Portal
              </button>
              <button
                onClick={() => {
                  playSound('nav');
                  setSelectedPlanetId(null);
                  setViewMode('galaxy');
                }}
                className={`px-2.5 py-1 rounded-lg font-mono text-[11px] cursor-pointer ${
                  viewMode === 'galaxy'
                    ? 'bg-[#00E5FF]/15 text-[#00E5FF] border border-[#00E5FF]/40'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                Galaxy
              </button>
            </div>
          )}
        </div>

        {/* Accessibility, Audio, Terminal & Assistant Controls */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {viewMode === 'portal' && (
            <>
              <button
                onClick={() => {
                  playSound('click');
                  setBoostOrbit((prev) => !prev);
                }}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-white/10 bg-[#080B1A]/80 font-mono text-[10px] text-slate-300 hover:border-[#00E5FF]/40 cursor-pointer"
              >
                <Gauge className="w-3.5 h-3.5 text-[#00E5FF]" />
                <span>ORBIT: {boostOrbit ? 'OVERDRIVE' : 'NOMINAL'}</span>
              </button>
              <button
                onClick={() => {
                  playSound('click');
                  setResetSignal((n) => n + 1);
                }}
                aria-label="Reset 3D view"
                className="p-1.5 rounded-lg border border-white/10 bg-[#080B1A]/80 text-slate-300 hover:border-[#00E5FF]/40 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </>
          )}

          <button
            onClick={() => {
              playSound('click');
              setReducedMotion((prev) => !prev);
            }}
            title="Toggle Reduced Motion"
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border font-mono text-[10px] cursor-pointer ${
              reducedMotion
                ? 'border-amber-400/45 bg-amber-500/15 text-amber-200'
                : 'border-white/10 bg-[#080B1A]/80 text-slate-300 hover:border-white/25'
            }`}
          >
            <Accessibility className="w-3.5 h-3.5" />
            <span>{reducedMotion ? 'REDUCED' : 'MOTION'}</span>
          </button>

          <button
            onClick={() => {
              const next = !soundEnabled;
              setSoundEnabled(next);
              if (next) soundEngine.playTone('nav', true);
            }}
            title="Toggle UI Sound Effects (Muted by default)"
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border font-mono text-[10px] cursor-pointer ${
              soundEnabled
                ? 'border-[#00E5FF]/45 bg-[#00E5FF]/15 text-[#00E5FF]'
                : 'border-white/10 bg-[#080B1A]/80 text-slate-300 hover:border-white/25'
            }`}
          >
            {soundEnabled ? (
              <Volume2 className="w-3.5 h-3.5" />
            ) : (
              <VolumeX className="w-3.5 h-3.5" />
            )}
            <span className="hidden sm:inline">{soundEnabled ? 'SOUND' : 'MUTED'}</span>
          </button>

          <button
            onClick={() => {
              playSound('click');
              setCursorEnabled((prev) => !prev);
            }}
            title="Toggle Custom Desktop Cursor"
            className={`hidden md:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border font-mono text-[10px] cursor-pointer ${
              cursorEnabled
                ? 'border-[#8B5CF6]/50 bg-[#8B5CF6]/15 text-[#c4b5fd]'
                : 'border-white/10 bg-[#080B1A]/80 text-slate-300 hover:border-white/25'
            }`}
          >
            <MousePointer2 className="w-3.5 h-3.5" />
            <span>CURSOR</span>
          </button>

          <button
            onClick={() => {
              playSound('terminal');
              setTerminalOpen(true);
            }}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-white/10 bg-[#080B1A]/80 font-mono text-[10px] text-slate-200 hover:border-[#00E5FF]/45 cursor-pointer"
          >
            <Terminal className="w-3.5 h-3.5 text-[#00E5FF]" />
            <span>TERMINAL</span>
          </button>

          <button
            onClick={() => {
              playSound('click');
              setGuideOpen(true);
            }}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#8B5CF6]/40 bg-[#8B5CF6]/15 font-mono text-[10px] text-[#c4b5fd] hover:bg-[#8B5CF6]/25 cursor-pointer"
          >
            <Compass className="w-3.5 h-3.5" />
            <span>GUIDE</span>
          </button>
        </div>
      </header>

      {/* ==================================================================== */}
      {/* ENVIRONMENT A: THE PORTAL (LANDING EXPERIENCE)                       */}
      {/* ==================================================================== */}
      {viewMode === 'portal' && (
        <main className="relative z-20 flex flex-col justify-between min-h-[calc(100vh-70px)] px-5 sm:px-10 lg:px-16 py-10 pointer-events-none">
          <div className="my-auto max-w-2xl pointer-events-auto space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#00E5FF]/35 bg-[#080B1A]/85 backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-[#00E5FF]" />
              <span className="font-mono text-[11px] tracking-[0.2em] text-[#00E5FF]">
                {PROFILE_DATA.brand} // {PROFILE_DATA.subtitle}
              </span>
            </div>

            <div className="space-y-3">
              <p className="font-mono text-xs sm:text-sm tracking-[0.22em] text-[#8B5CF6] uppercase">
                {PROFILE_DATA.title}
              </p>
              <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight font-['Space_Grotesk'] leading-[1.08]">
                {PROFILE_DATA.name}
              </h1>
              <p className="text-lg sm:text-xl font-medium text-[#00E5FF]">
                &ldquo;{PROFILE_DATA.tagline}&rdquo;
              </p>
            </div>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl bg-[#050510]/55 backdrop-blur-sm p-4 rounded-2xl border border-white/10">
              {PROFILE_DATA.intro}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                onClick={enterUniverse}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#00E5FF] to-[#2563EB] text-[#050510] font-bold text-xs sm:text-sm tracking-wider shadow-[0_0_30px_rgba(0,229,255,0.35)] hover:brightness-110 transition cursor-pointer"
              >
                <Globe className="w-4 h-4" />
                <span>ENTER THE UNIVERSE</span>
              </button>

              <button
                onClick={() => navigateToWorld('PROJECTS')}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl border border-white/20 bg-[#080B1A]/85 backdrop-blur-md text-white font-semibold text-xs sm:text-sm tracking-wider hover:border-[#00E5FF]/60 hover:text-[#00E5FF] transition cursor-pointer"
              >
                <Layers className="w-4 h-4" />
                <span>VIEW MY PROJECTS</span>
              </button>
            </div>
          </div>

          {/* Portal Telemetry Footer */}
          <footer className="mt-10 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] text-slate-400 pointer-events-auto">
            <div className="flex items-center gap-2">
              <Radio className="w-3.5 h-3.5 text-[#00E5FF]" />
              <span>
                VECTOR PARALLAX // X:{telemetry.x} Y:{telemetry.y}
              </span>
            </div>
            <div className="flex items-center gap-2 text-slate-300">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>{THEME_CONFIG.stage.statusText}</span>
            </div>
          </footer>
        </main>
      )}

      {/* ==================================================================== */}
      {/* ENVIRONMENT B1: THE INTERACTIVE 3D GALAXY                            */}
      {/* ==================================================================== */}
      {viewMode === 'galaxy' && (
        <main className="relative z-20 flex flex-col justify-between min-h-[calc(100vh-70px)] px-4 sm:px-8 py-6 pointer-events-none">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="pointer-events-auto p-4 rounded-2xl border border-white/10 bg-[#080B1A]/80 backdrop-blur-md max-w-md">
              <div className="font-mono text-[10px] tracking-[0.2em] text-[#00E5FF] uppercase">
                NEXUS GALAXY // 5 INTERACTIVE WORLDS
              </div>
              <h2 className="text-lg sm:text-xl font-bold font-['Space_Grotesk'] mt-0.5">
                Select a Planet to Inspect or Explore
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Click any orbiting planet in 3D space or use the accessible planet dock below.
              </p>
            </div>

            {/* Selected Planet Focus Card */}
            {selectedPlanetObj && (
              <div className="pointer-events-auto w-full sm:w-96 p-5 rounded-2xl border border-[#00E5FF]/45 bg-[#080B1A]/92 backdrop-blur-xl shadow-[0_0_40px_rgba(0,229,255,0.18)] space-y-3">
                <div className="flex items-center justify-between">
                  <span
                    className="font-mono text-xs font-bold tracking-widest"
                    style={{ color: selectedPlanetObj.color }}
                  >
                    WORLD {selectedPlanetObj.code} // {selectedPlanetObj.name}
                  </span>
                  <button
                    onClick={() => setSelectedPlanetId(null)}
                    aria-label="Unfocus planet"
                    className="p-1 rounded-lg border border-white/10 text-slate-400 hover:text-white cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-xs text-slate-300">{selectedPlanetObj.subtitle}</p>
                <div className="flex items-center gap-2 pt-1">
                  <button
                    onClick={() => navigateToWorld(selectedPlanetObj.id)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#00E5FF] text-[#050510] font-bold text-xs cursor-pointer hover:brightness-110"
                  >
                    <span>OPEN {selectedPlanetObj.name}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setSelectedPlanetId(null)}
                    className="px-3 py-2.5 rounded-xl border border-white/15 bg-white/5 font-mono text-xs text-slate-200 hover:bg-white/10 cursor-pointer"
                  >
                    Galaxy
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Accessible & Touch-Friendly Bottom Planet Dock */}
          <div className="pointer-events-auto mx-auto w-full max-w-3xl p-2.5 rounded-2xl border border-white/15 bg-[#080B1A]/90 backdrop-blur-xl flex flex-wrap items-center justify-center gap-2">
            {PLANETS_DATA.map((planet) => {
              const active = selectedPlanetId === planet.id;
              return (
                <button
                  key={planet.id}
                  onClick={() => {
                    playSound('click');
                    setSelectedPlanetId(planet.id);
                  }}
                  onDoubleClick={() => navigateToWorld(planet.id)}
                  style={{
                    borderColor: active ? planet.color : 'rgba(255,255,255,0.1)',
                  }}
                  className={`px-3.5 py-2 rounded-xl border font-mono text-xs transition cursor-pointer ${
                    active
                      ? 'bg-white/10 text-white shadow-md'
                      : 'bg-[#050510]/70 text-slate-300 hover:text-white'
                  }`}
                >
                  <span style={{ color: planet.color }}>{planet.code}</span> {planet.name}
                </button>
              );
            })}
          </div>
        </main>
      )}

      {/* ==================================================================== */}
      {/* ENVIRONMENT B2: FULL PORTFOLIO WORLD SECTIONS                        */}
      {/* ==================================================================== */}
      {viewMode === 'world' && (
        <main className="relative z-20 max-w-5xl mx-auto px-4 sm:px-8 py-8 space-y-6">
          {/* World Switcher Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl border border-white/10 bg-[#080B1A]/85 backdrop-blur-xl">
            <div className="flex flex-wrap items-center gap-1.5">
              {PLANETS_DATA.map((planet) => (
                <button
                  key={planet.id}
                  onClick={() => navigateToWorld(planet.id)}
                  className={`px-3 py-1.5 rounded-xl font-mono text-xs transition cursor-pointer ${
                    selectedPlanetId === planet.id
                      ? 'bg-[#00E5FF] text-[#050510] font-bold'
                      : 'text-slate-300 hover:bg-white/10'
                  }`}
                >
                  {planet.code} {planet.name}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  playSound('nav');
                  setViewMode('galaxy');
                }}
                className="px-3 py-1.5 rounded-xl border border-[#00E5FF]/40 bg-[#00E5FF]/10 text-[#00E5FF] font-mono text-xs hover:bg-[#00E5FF]/20 cursor-pointer"
              >
                ← Back to Galaxy
              </button>
              <button
                onClick={returnToPortal}
                className="px-3 py-1.5 rounded-xl border border-white/15 bg-white/5 text-slate-200 font-mono text-xs hover:bg-white/10 cursor-pointer"
              >
                Portal
              </button>
            </div>
          </div>

          {/* Active World Content */}
          {selectedPlanetId === 'PROFILE' && (
            <ProfileWorldSection onPlaySound={playSound} />
          )}
          {selectedPlanetId === 'SKILLS' && (
            <SkillsConstellationPanel
              skillsByCategory={SKILLS_DATA}
              reducedMotion={reducedMotion}
              onPlaySound={playSound}
            />
          )}
          {selectedPlanetId === 'PROJECTS' && (
            <ProjectsWorldSection onPlaySound={playSound} />
          )}
          {selectedPlanetId === 'JOURNEY' && (
            <JourneyWorldSection onPlaySound={playSound} />
          )}
          {selectedPlanetId === 'CONNECT' && (
            <ConnectWorldSection onPlaySound={playSound} />
          )}
        </main>
      )}

      {/* Stage 4 & 5 Interactive Overlays */}
      <NexusTerminalDrawer
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
        onNavigateWorld={(worldId) => {
          setTerminalOpen(false);
          navigateToWorld(worldId);
        }}
        onReturnPortal={() => {
          setTerminalOpen(false);
          returnToPortal();
        }}
        onToggleReducedMotion={() => setReducedMotion((prev) => !prev)}
        onToggleSound={() => setSoundEnabled((prev) => !prev)}
        onPlaySound={playSound}
      />

      <NavigationAssistantModal
        isOpen={guideOpen}
        onClose={() => setGuideOpen(false)}
        onNavigateWorld={navigateToWorld}
        onReturnPortal={returnToPortal}
        onPlaySound={playSound}
      />
    </div>
  );
}