import React from 'react';
import { 
    SiTensorflow, SiGooglecloud, SiTypescript, SiPython, 
    SiReact, SiNodedotjs, SiMongodb, SiExpress, 
    SiTailwindcss, SiOpenai, SiVite 
} from 'react-icons/si';
import { FaLaptopCode, FaCogs, FaShieldAlt, FaBrain, FaFilm } from 'react-icons/fa';

// Screenshots
import drishtiSS from '../assets/Images/drishti_ss.png';
import fasalrakshakSS from '../assets/Images/fasalrakshak_ss.png';
import continuumSS from '../assets/Images/continuum_1.jpg';
import intervueSS from '../assets/Images/intervue_mockup.jpg';
import truthstormSS from '../assets/Images/truthstorm_ss.png';
import debateAISS from '../assets/Images/debate_ai_visual.png';
import movieSS from '../assets/Images/movie_explorer_visual.png';

// Presentations
import intervuePPT from '../assets/Images/certificates/intervue_ppt.pdf';
import continuumPPT from '../assets/Images/certificates/continuum_ppt.pdf';

export const featuredProjects = [
    {
        id: "drishti",
        title: "Drishti — The Third Eye",
        tagline: "AI Visual Assistant for the Visually Impaired",
        desc: "A production-grade, multi-modal AI system focusing on computer vision and LLMs. It turns any smartphone into an autonomous assistant that describes scenes, detects faces, and guides users with depth-aware obstacle warnings.",
        features: ["Scene Interpretation", "Obstacle Detection", "Biometric Face Recognition", "Fuzzy Voice Control"],
        tech: [
            { icon: <SiTensorflow />, name: "TensorFlow.js" },
            { icon: <SiGooglecloud />, name: "Gemini AI" },
            { icon: <SiTypescript />, name: "TypeScript" },
            { icon: <SiPython />, name: "YOLOv8" }
        ],
        repo: "https://github.com/rishi919-rgb/Drishti",
        demo: "#",
        img: drishtiSS,
        size: "large",
        accent: "var(--secondary)"
    },
    {
        id: "fasalrakshak",
        title: "FasalRakshak AI",
        tagline: "Intelligent Agricultural Companion",
        desc: "A next-generation companion built exclusively for farmers. Replaces scattered data and guesswork with real-time, localized, and actionable agricultural intelligence — powered by cutting-edge AI.",
        features: ["Crop Pathology Engine", "Hyper-Local Weather", "Smart Soil Health Hub", "Multilingual Support"],
        tech: [
            { icon: <SiReact />, name: "React" },
            { icon: <SiNodedotjs />, name: "Node.js" },
            { icon: <SiMongodb />, name: "MongoDB" },
            { icon: <SiGooglecloud />, name: "Gemini AI" }
        ],
        repo: "https://github.com/kamleshchandela/fasalrakshak",
        demo: "#",
        img: fasalrakshakSS,
        size: "large",
        accent: "#10b981"
    },
    {
        id: "devmind",
        title: "DevMind (Continuum)",
        tagline: "AI Self-Healing & Engineering Memory (Hackarambh)",
        desc: "Built for Hackarambh, Continuum is an AI agent system designed to solve the statelessness of LLM engineering loops. Using Vectorize Hindsight, the agent retains and reflects on historical resolution memories across sessions, while cascadeflow runtime intelligence manages model routing, cost, and budget escalation.",
        features: ["Hindsight Memory Retention", "CascadeFlow Model Routing", "Self-Healing Ops Loop", "Backend-Specific Agent Loop"],
        tech: [
            { icon: <SiNodedotjs />, name: "Node.js" },
            { icon: <SiTypescript />, name: "TypeScript" },
            { icon: <SiExpress />, name: "Express" },
            { icon: <SiMongodb />, name: "Supabase" }
        ],
        repo: "https://github.com/atulXdev/DevMind",
        demo: "#",
        img: continuumSS,
        size: "standard",
        accent: "#2BA8A2",
        icon: <FaCogs />,
        ppt: continuumPPT,
        youtube: "https://youtu.be/zut4kN8cHsU?si=6Xz_e0l5g4pjFsKs"
    },
    {
        id: "intervue-ai",
        title: "InterVue AI",
        tagline: "The AI Interviewer That Already Knows You",
        desc: "Built for Hackarambh by team PseudoCode, InterVue AI is an interactive mock interview simulation platform. It builds a unified candidate profile by scraping the candidate's GitHub projects, LinkedIn history, and PDF resumes, conducts real-time voice and photorealistic avatar (HeyGen) interviews over WebRTC with sub-300ms latency, and provides a detailed feedback dashboard with confidence analysis and personalized learning plans.",
        features: ["360° Candidate Profiling", "HeyGen LiveAvatar WebRTC Interaction", "Ultra-Low Latency Voice Pipeline (Groq + Deepgram)", "Dynamic Question Generator", "Personalized Growth plans"],
        tech: [
            { icon: <SiReact />, name: "Next.js 14" },
            { icon: <SiTypescript />, name: "TypeScript" },
            { icon: <SiTailwindcss />, name: "Tailwind CSS" },
            { icon: <SiOpenai />, name: "Groq LLM" }
        ],
        repo: "https://github.com/kamleshchandela/intervue-ai",
        demo: "#",
        img: intervueSS,
        size: "standard",
        accent: "#FFD23F",
        icon: <FaLaptopCode />,
        ppt: intervuePPT,
        youtube: "https://youtu.be/RCiCnoKoHV0?si=Hg_fTTbKZfgDZrhV"
    },
    {
        id: "truthstorm",
        title: "TruthStorm AI",
        tagline: "Digital Forensics Platform",
        desc: "Advanced investigation tool that exposes misinformation using multimodal AI. Verifies viral claims and images with real-time credibility scoring.",
        features: ["Multimodal Scans", "Veracity Scoring", "Secure Audit Log"],
        tech: [
            { icon: <SiReact />, name: "React 19" },
            { icon: <SiGooglecloud />, name: "Gemini 1.5" },
            { icon: <SiMongodb />, name: "MongoDB" }
        ],
        repo: "https://github.com/rishi919-rgb/truthstorm",
        demo: "https://truthstorm.netlify.app/",
        img: truthstormSS,
        size: "standard",
        accent: "#3b82f6",
        icon: <FaShieldAlt />
    },
    {
        id: "debate-ai",
        title: "Debate AI",
        tagline: "LLM-Powered Debate Moderation",
        desc: "Conversational moderator that evaluates argument strength and fallacies in academic Point-Counterpoint exchanges.",
        features: ["Real-Time Fallacy Detection", "Structured Memory Rounds", "LangChain Reasoning Loop"],
        tech: [
            { icon: <SiOpenai />, name: "OpenAI GPT-4" },
            { icon: <SiTypescript />, name: "LangChain" },
            { icon: <SiReact />, name: "FastAPI" }
        ],
        repo: "https://github.com/rishi919-rgb/AssignmentsCG/tree/main/Debate%20AI",
        demo: "#",
        img: debateAISS,
        size: "standard",
        accent: "#818cf8",
        icon: <FaBrain />
    },
    {
        id: "movie-explorer",
        title: "Movie Explorer",
        tagline: "Cinematic Content Discovery Engine",
        desc: "High-fidelity search and recommendation system integratingTMDB API with customizable filtering.",
        features: ["Predictive Search", "Interactive Carousels", "Responsive Grid Layouts"],
        tech: [
            { icon: <SiReact />, name: "React 19" },
            { icon: <SiTailwindcss />, name: "Tailwind CSS" },
            { icon: <SiVite />, name: "TMDB API" }
        ],
        repo: "https://github.com/rishi919-rgb/AssignmentsCG/tree/main/MovieExplorer",
        demo: "https://movies-explore-react.netlify.app/",
        img: movieSS,
        size: "standard",
        accent: "#f43f5e",
        icon: <FaFilm />
    }
];
