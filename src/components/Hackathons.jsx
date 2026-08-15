import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaLaptopCode, FaLightbulb, FaAward, FaBuilding, FaExternalLinkAlt, FaMapMarkerAlt, FaCalendarAlt, FaTrophy } from 'react-icons/fa';
import groupImg1 from '../assets/Images/group image 1 .jpeg';
import groupImg2 from '../assets/Images/group image 2.jpeg';
import devHeatCert from '../assets/Images/certificates/b8686d9a-a9d6-42a4-a1af-37a49e11331c.pdf';
import hackarambhGroupImg1 from '../assets/Images/IMG_1871.jpg';
import hackarambhGroupImg2 from '../assets/Images/IMG_20260710_174548.jpg';
import biothonIndCert from '../assets/Images/certificates/Rishikesh_Singh.jpg';
import biothonTeamCert from '../assets/Images/certificates/TM_GPKBPY_PseudoCode.jpg';
import continuum1 from '../assets/Images/continuum_1.jpg';
import continuum2 from '../assets/Images/continuum_2.jpg';
import continuum3 from '../assets/Images/continuum_3.jpg';
import continuum4 from '../assets/Images/continuum_4.jpg';
import continuum5 from '../assets/Images/continuum_5.jpg';

const Hackathons = () => {
    const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
    const [expandedHacks, setExpandedHacks] = useState({});

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth <= 768);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const toggleExpand = (idx) => {
        setExpandedHacks(prev => ({
            ...prev,
            [idx]: !prev[idx]
        }));
    };

    const hackathons = [
        {
            name: "Hackarambh",
            tagline: "Building AI Agents with Hindsight & cascadeflow",
            org: "Hackarambh Hackathon Committee",
            location: "Gujarat, India",
            date: "July 2026",
            track: "AI & Agents Track (Backend-Specific Project)",
            accentColor: '#2BA8A2',
            projectLink: "/project/devmind",
            images: [hackarambhGroupImg1, hackarambhGroupImg2, continuum1, continuum2, continuum3, continuum4, continuum5],
            problem: "AI Agent systems and LLM reasoning loops suffer from state loss between user sessions, leading to disjointed behavior. Furthermore, blindly routing every request to premium foundation models creates unsustainable costs, high latency, and budget exhaustion.",
            solution: "Designed and built Continuum, a high-performance backend-specific agent system. It integrates Vectorize Hindsight memory to allow agents to retain, recall, and reflect on historical engineering context across sessions. It couples this with cascadeflow for runtime intelligence, enabling dynamic model routing, cost controls, latency budgets, and escalation fallback routing with complete auditable logs.",
            outcome: "🚀 Featured Hackarambh Submission demonstrating memory-influenced behavior and cost-aware runtime routing",
        },
        {
            name: "BIOTHON 2026",
            tagline: "National Level Bio-Hackathon",
            org: "Marwadi University",
            location: "Rajkot, Gujarat",
            date: "July 22, 2026",
            track: "Bioinformatics Track",
            accentColor: '#3b82f6',
            images: [biothonTeamCert, biothonIndCert],
            certLink: biothonTeamCert,
            problem: "Develop innovative computing applications in the field of bioinformatics, genetics, and biotechnology to solve real-world biological challenges.",
            solution: "Designed and implemented an interactive analytics platform for biological data visualization, leveraging machine learning for genetic trait analysis and diagnostic assistance, presenting the final solution before a panel of industry experts at Marwadi University.",
            outcome: "🏆 Selected as a National Finalist (Top Teams) & Round 2 Qualifier (Team PseudoCode)",
        },
        {
            name: "Craftathon 2026",
            tagline: "36-Hour Coding Survival Challenge",
            org: "Gandhinagar University",
            location: "Gandhinagar, Gujarat",
            date: "April 3–4, 2026",
            track: "GreenTech Track",
            accentColor: '#22c55e',
            images: [groupImg1, groupImg2],
            problem: "Leverage AI and IoT technologies to create an accessible, early warning system for crop diseases that helps small and marginal farmers reduce crop loss — designed specifically for low-connectivity rural environments with voice-first accessibility.",
            solution: "Built 'Fasal Rakshak', an AI-powered IoT early warning system. Integrated a TensorFlow/Keras CNN model capable of identifying 26 crop diseases across 14 species. Backed by a Django REST API, offline-capable PWA with voice navigation, and proactive community outbreak alerts using anonymized farm data.",
            outcome: "🏆 2nd Place in GreenTech Domain  •  🎯 Ranked 10th Overall out of 131 Teams",
        },
        {
            name: "Dev Heat Hackathon",
            tagline: "Spring Fiesta — AI & Innovation Track",
            org: "IIIT Surat",
            location: "Surat, Gujarat",
            date: "2025",
            track: "AI Innovation",
            accentColor: '#6366f1',
            certLink: devHeatCert,
            problem: "Design and build an AI-powered system capable of structuring coherent arguments, identifying logical fallacies in real-time, and moderating high-stakes academic debate sessions autonomously.",
            solution: "Built 'Debate AI', an LLM-powered conversational agent built using LangChain and OpenAI. The system formulates fact-checked rebuttals, evaluates argument strength, detects logical fallacies, and can moderate point-counterpoint exchanges with contextual memory across rounds.",
            outcome: "Certificate of Participation — Indian Institute of Information Technology (IIIT), Surat",
        }
    ];

    return (
        <section id="hackathons" className="section-padding" style={{ background: 'rgba(0,0,0,0.2)' }}>
            <div className="container-width">
                <center>
                    <div style={{ marginBottom: '4rem' }}>
                        <span style={{ 
                            color: 'var(--secondary)', 
                            fontWeight: '800', 
                            letterSpacing: '3px', 
                            fontSize: '0.8rem', 
                            textTransform: 'uppercase',
                            opacity: 0.8
                        }}>COMPETITIVE CODING</span>
                        <h2 className="section-title" style={{ marginTop: '0.5rem', fontWeight: '900' }}>Hackathons</h2>
                    </div>
                </center>

                <div className="mobile-carousel" style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
                    {hackathons.map((hack, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.15, duration: 0.5 }}
                            className="glass-card mobile-carousel-card"
                            style={{
                                padding: '0',
                                overflow: 'hidden',
                                borderLeft: `4px solid ${hack.accentColor}`,
                                borderRadius: '16px'
                            }}
                        >
                            {/* Image Grid */}
                            {hack.images && (
                                <div style={{ 
                                    display: 'grid', 
                                    gridTemplateColumns: '1fr 1fr', 
                                    gap: '3px',
                                    height: 'clamp(200px, 45vw, 320px)',
                                    background: '#0a0a0f'
                                }}>
                                    {hack.images.slice(0, 2).map((img, i) => (
                                        <div key={i} style={{ overflow: 'hidden', position: 'relative', background: 'rgba(255,255,255,0.02)' }}>
                                            <img 
                                                src={img} 
                                                alt={`${hack.name} ${i + 1}`} 
                                                style={{ 
                                                    width: '100%', 
                                                    height: '100%', 
                                                    objectFit: hack.name === 'BIOTHON 2026' ? 'contain' : 'cover', 
                                                    objectPosition: 'center center',
                                                    transition: 'transform 0.4s ease',
                                                    display: 'block'
                                                }} 
                                            />
                                        </div>
                                    ))}
                                </div>
                            )}

                                <div style={{ padding: 'clamp(1.2rem, 3vw, 2rem)' }}>

                                {/* Header */}
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
                                    <div>
                                        <div style={{ 
                                            display: 'inline-block',
                                            background: `${hack.accentColor}20`,
                                            color: hack.accentColor,
                                            fontSize: '0.75rem',
                                            fontWeight: '700',
                                            letterSpacing: '2px',
                                            textTransform: 'uppercase',
                                            padding: '0.25rem 0.75rem',
                                            borderRadius: '20px',
                                            border: `1px solid ${hack.accentColor}40`,
                                            marginBottom: '0.7rem'
                                        }}>
                                            {hack.track}
                                        </div>
                                        <h3 style={{ fontSize: 'clamp(1.2rem, 4vw, 1.7rem)', color: 'var(--text-main)', marginBottom: '0.3rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
                                            <FaLaptopCode color={hack.accentColor} /> {hack.name}
                                        </h3>
                                        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '0.5rem', fontStyle: 'italic' }}>{hack.tagline}</p>
                                        <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
                                            <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                                <FaBuilding color={hack.accentColor} /> {hack.org}
                                            </span>
                                            <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                                <FaMapMarkerAlt color={hack.accentColor} /> {hack.location}
                                            </span>
                                            <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                                <FaCalendarAlt color={hack.accentColor} /> {hack.date}
                                            </span>
                                        </div>
                                    </div>
                                    <div style={{ display: 'flex', gap: '0.8rem', flexWrap: 'wrap' }}>
                                        {hack.projectLink && (
                                            <Link to={hack.projectLink} style={{
                                                display: 'inline-flex',
                                                alignItems: 'center',
                                                gap: '0.5rem',
                                                padding: '0.65rem 1.3rem',
                                                background: `${hack.accentColor}15`,
                                                color: hack.accentColor,
                                                border: `1px solid ${hack.accentColor}50`,
                                                borderRadius: '30px',
                                                fontSize: '0.85rem',
                                                fontWeight: '700',
                                                textDecoration: 'none',
                                                transition: 'all 0.3s ease',
                                                whiteSpace: 'nowrap'
                                            }}
                                            onMouseOver={e => { e.currentTarget.style.background = `${hack.accentColor}30`; e.currentTarget.style.boxShadow = `0 0 20px ${hack.accentColor}30`; }}
                                            onMouseOut={e => { e.currentTarget.style.background = `${hack.accentColor}15`; e.currentTarget.style.boxShadow = 'none'; }}
                                            >
                                                <FaExternalLinkAlt size={12} style={{ color: hack.accentColor }} /> View Project
                                            </Link>
                                        )}
                                        {hack.certLink && (
                                            <a href={hack.certLink} target="_blank" rel="noopener noreferrer" style={{
                                                display: 'inline-flex',
                                                alignItems: 'center',
                                                gap: '0.5rem',
                                                padding: '0.65rem 1.3rem',
                                                background: `${hack.accentColor}15`,
                                                color: hack.accentColor,
                                                border: `1px solid ${hack.accentColor}50`,
                                                borderRadius: '30px',
                                                fontSize: '0.85rem',
                                                fontWeight: '700',
                                                textDecoration: 'none',
                                                transition: 'all 0.3s ease',
                                                whiteSpace: 'nowrap'
                                            }}
                                            onMouseOver={e => { e.currentTarget.style.background = `${hack.accentColor}30`; e.currentTarget.style.boxShadow = `0 0 20px ${hack.accentColor}30`; }}
                                            onMouseOut={e => { e.currentTarget.style.background = `${hack.accentColor}15`; e.currentTarget.style.boxShadow = 'none'; }}
                                            >
                                                <FaExternalLinkAlt size={12} /> View Certificate
                                            </a >
                                        )}
                                    </div>
                                </div>

                                {/* Divider */}
                                <div style={{ height: '1px', background: 'rgba(255,255,255,0.06)', marginBottom: '1.5rem' }} />

                                {isMobile && (
                                    <button 
                                        onClick={() => toggleExpand(idx)}
                                        style={{
                                            width: '100%',
                                            padding: '0.8rem 1.5rem',
                                            background: `${hack.accentColor}10`,
                                            color: hack.accentColor,
                                            border: `1px dashed ${hack.accentColor}40`,
                                            borderRadius: '50px',
                                            fontSize: '0.8rem',
                                            fontWeight: '800',
                                            letterSpacing: '1px',
                                            cursor: 'pointer',
                                            marginTop: '0.5rem',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            gap: '0.5rem',
                                            transition: 'all 0.3s ease',
                                            textTransform: 'uppercase'
                                        }}
                                        onMouseOver={e => { e.currentTarget.style.background = `${hack.accentColor}20`; }}
                                        onMouseOut={e => { e.currentTarget.style.background = `${hack.accentColor}10`; }}
                                    >
                                        {expandedHacks[idx] ? "Hide Details" : "Explore Details →"}
                                    </button>
                                )}

                                <AnimatePresence>
                                    {(!isMobile || expandedHacks[idx]) && (
                                        <motion.div
                                            initial={isMobile ? { height: 0, opacity: 0, marginTop: 0 } : false}
                                            animate={{ height: 'auto', opacity: 1, marginTop: isMobile ? '1.5rem' : '0rem' }}
                                            exit={{ height: 0, opacity: 0, marginTop: 0 }}
                                            transition={{ duration: 0.3, ease: 'easeInOut' }}
                                            style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column', gap: '1rem' }}
                                        >
                                            {/* Problem Statement */}
                                            <div style={{ background: 'rgba(245,158,11,0.05)', padding: '1.2rem 1.4rem', borderRadius: '10px', borderLeft: '3px solid #f59e0b' }}>
                                                <h4 style={{ color: '#f59e0b', fontSize: '0.85rem', fontWeight: '700', letterSpacing: '1.5px', textTransform: 'uppercase', marginBottom: '0.6rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                                    <FaLightbulb /> Problem Statement
                                                </h4>
                                                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.6', margin: 0 }}>{hack.problem}</p>
                                            </div>

                                            {/* Proposed Solution */}
                                            <div style={{ background: 'rgba(99,102,241,0.05)', padding: '1.2rem 1.4rem', borderRadius: '10px', borderLeft: '3px solid #6366f1' }}>
                                                <h4 style={{ color: '#818cf8', fontSize: '0.85rem', fontWeight: '700', letterSpacing: '1.5px', textTransform: 'uppercase', marginBottom: '0.6rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                                    <FaLaptopCode /> Proposed Solution
                                                </h4>
                                                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.6', margin: 0 }}>{hack.solution}</p>
                                            </div>

                                            {/* Outcome */}
                                            <div style={{ background: `${hack.accentColor}08`, padding: '1.2rem 1.4rem', borderRadius: '10px', borderLeft: `3px solid ${hack.accentColor}` }}>
                                                <h4 style={{ color: hack.accentColor, fontSize: '0.85rem', fontWeight: '700', letterSpacing: '1.5px', textTransform: 'uppercase', marginBottom: '0.6rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                                    <FaTrophy /> Outcome
                                                </h4>
                                                <p style={{ color: 'var(--text-main)', fontSize: '1rem', fontWeight: '600', margin: 0 }}>{hack.outcome}</p>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Hackathons;
