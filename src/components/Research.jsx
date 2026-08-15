import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    FaBookOpen, FaFilePdf, FaCalendarAlt, FaUniversity, 
    FaUser, FaCheckCircle, FaTimes, FaGraduationCap, FaNetworkWired, FaServer
} from 'react-icons/fa';
import { SiNextdotjs, SiNodedotjs, SiFastapi, SiPostgresql, SiSocketdotio } from 'react-icons/si';

import researchPaperCert from '../assets/Images/certificates/Certificate-58.pdf';

const Research = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Prevent body scroll when modal is open.
    useEffect(() => {
        if (isModalOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => { document.body.style.overflow = 'unset'; };
    }, [isModalOpen]);

    const authors = [
        { name: "Kamlesh Chandela", degree: "B.E. in Computer Science", school: "Swaminarayan University, Kalol, Gujarat, India" },
        { name: "Rishikesh Singh", degree: "B.E. in Computer Science", school: "Swaminarayan University, Kalol, Gujarat, India" },
        { name: "Jonty Patel", degree: "B.E. in Computer Science", school: "Swaminarayan University, Kalol, Gujarat, India" },
        { name: "Jiya Patel", degree: "B.Tech in Computer Engineering", school: "Institute of Advanced Research, Koba, Gandhinagar, Gujarat, India" }
    ];

    const timeline = [
        { label: "Research & Development", status: "completed" },
        { label: "Paper Submission", status: "completed" },
        { label: "Peer Review", status: "completed" },
        { label: "Accepted with Revisions", status: "active", note: "Max 7-Page Revised Manuscript Requested" }
    ];

    const metrics = [
        { val: "99.1%", label: "Bail Eligibility Accuracy", desc: "BNSS Sec 479 matching logic" },
        { val: "87.4%", label: "Weighted lawyer precision", desc: "Top-1 recommendation match" },
        { val: "<95 ms", label: "Real-time Alert Latency", desc: "WebSocket transmission time" },
        { val: "78.6", label: "System Usability Score", desc: "SUS evaluation scale (out of 100)" }
    ];

    const techStack = [
        { icon: <SiNextdotjs />, name: "Next.js 14" },
        { icon: <SiNodedotjs />, name: "Node.js" },
        { icon: <SiFastapi />, name: "FastAPI" },
        { icon: <SiPostgresql />, name: "PostgreSQL" },
        { icon: <SiSocketdotio />, name: "Socket.IO" },
        { icon: <FaNetworkWired />, name: "LegalBERT" }
    ];

    return (
        <section id="research" className="section-padding" style={{ position: 'relative', overflow: 'hidden' }}>
            <style>{`
                .research-grid {
                    display: grid;
                    grid-template-columns: 1.2fr 0.8fr;
                    gap: 2.5rem;
                    align-items: start;
                }
                .research-metrics-grid {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 1.2rem;
                    margin-bottom: 1.2rem;
                }
                .research-main-card {
                    padding: clamp(1.2rem, 5vw, 2.5rem);
                }
                .research-sub-card {
                    padding: clamp(1.2rem, 4vw, 2rem);
                }
                .research-utrc-stat {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    gap: 1rem;
                }
                .research-cert-card {
                    padding: 1.5rem;
                    display: flex;
                    gap: 1rem;
                    align-items: center;
                }
                @media (max-width: 992px) {
                    .research-grid {
                        grid-template-columns: 1fr;
                        gap: 2rem;
                    }
                }
                @media (max-width: 576px) {
                    .research-utrc-stat {
                        flex-direction: column;
                        align-items: flex-start;
                        gap: 0.8rem;
                    }
                    .research-utrc-stat div:last-child {
                        text-align: left !important;
                    }
                    .research-cert-card {
                        flex-direction: column;
                        align-items: flex-start;
                        gap: 1.2rem;
                    }
                    .research-cert-card button {
                        width: 100%;
                    }
                }
                @media (max-width: 480px) {
                    .research-metrics-grid {
                        grid-template-columns: 1fr;
                        gap: 0.8rem;
                    }
                }
            `}</style>
            <div className="container-width">
                {/* Section Header */}
                <center>
                    <div style={{ marginBottom: '4rem' }}>
                        <span style={{ 
                            color: 'var(--secondary)', 
                            fontWeight: '800', 
                            letterSpacing: '3px', 
                            fontSize: '0.8rem', 
                            textTransform: 'uppercase',
                            opacity: 0.8
                        }}>ACADEMIC RESEARCH</span>
                        <h2 className="section-title" style={{ marginTop: '0.5rem', fontWeight: '900', display: 'block' }}>Research & Publications</h2>
                        <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0.5rem auto 0 auto', fontSize: '1rem', lineHeight: '1.6' }}>
                            Exploring technology at the intersection of AI, legal informatics, and access to justice.
                        </p>
                    </div>
                </center>

                {/* Main Asymmetric Grid */}
                <div className="research-grid">
                    
                    {/* Left Column: Paper Details */}
                    <motion.div 
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="glass-card research-main-card"
                        style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
                    >
                        {/* Meta Tags */}
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem', alignItems: 'center' }}>
                            <span style={{
                                padding: '0.35rem 0.9rem',
                                background: 'rgba(96, 165, 250, 0.15)',
                                color: 'var(--secondary)',
                                borderRadius: '50px',
                                fontSize: '0.72rem',
                                fontWeight: '800',
                                letterSpacing: '1px',
                                textTransform: 'uppercase',
                                border: '1px solid rgba(96, 165, 250, 0.3)'
                            }}>
                                Research Paper • ICETAI 2026
                            </span>
                            <span style={{
                                padding: '0.35rem 0.9rem',
                                background: 'rgba(245, 158, 11, 0.15)',
                                color: '#f59e0b',
                                borderRadius: '50px',
                                fontSize: '0.72rem',
                                fontWeight: '800',
                                letterSpacing: '1px',
                                textTransform: 'uppercase',
                                border: '1px solid rgba(245, 158, 11, 0.3)',
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '6px'
                            }}>
                                <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#f59e0b', display: 'inline-block' }}></span>
                                Accepted with Revisions
                            </span>
                            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: '600' }}>
                                Paper ID: ICETAI26_070
                            </span>
                        </div>

                        {/* Title */}
                        <h3 style={{ fontSize: 'clamp(1.3rem, 2.5vw, 1.8rem)', color: '#fff', fontWeight: '800', lineHeight: '1.3', letterSpacing: '-0.5px' }}>
                            NyayaSetu: An Integrated Full-Stack Web Platform for Automated Undertrial Prisoner Legal Aid Matching, Default Bail Eligibility Detection, and Real-Time Case Tracking in India
                        </h3>

                        {/* Conference Context */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', padding: '1rem', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', borderLeft: '3px solid var(--secondary)' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', color: '#fff', fontWeight: '600' }}>
                                <FaUniversity style={{ color: 'var(--secondary)', flexShrink: 0 }} />
                                <span>ICETAI 2026 — International Conference on Emerging Trends in AI-ML & Innovation</span>
                            </div>
                            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginLeft: '24px' }}>
                                Organized by Rai School of Engineering, Rai University, Ahmedabad, Gujarat, India
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.82rem', color: 'var(--text-muted)', marginLeft: '24px', marginTop: '2px' }}>
                                <FaCalendarAlt size={12} />
                                <span>30–31 July 2026</span>
                            </div>
                        </div>

                        {/* Abstract */}
                        <div>
                            <h4 style={{ fontSize: '0.9rem', color: 'var(--secondary)', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '0.5rem', fontWeight: '700' }}>Abstract</h4>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: '1.6' }}>
                                NyayaSetu is designed to improve coordination in the undertrial legal-aid workflow in India. 
                                The system focuses on automated assessment of undertrial bail eligibility under <strong>BNSS Section 479</strong>, 
                                intelligent legal-aid lawyer recommendation matching, real-time case notifications, lawyer accountability tracking, 
                                and multilingual family-facing access—backed by a privacy-aware architecture to protect sensitive prisoner records.
                            </p>
                        </div>

                        {/* Tech Stack Badge Row */}
                        <div>
                            <h4 style={{ fontSize: '0.9rem', color: 'var(--secondary)', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '0.75rem', fontWeight: '700' }}>Technology Stack</h4>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                                {techStack.map((tech, idx) => (
                                    <span key={idx} style={{
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: '6px',
                                        background: 'rgba(255,255,255,0.03)',
                                        border: '1px solid rgba(255,255,255,0.08)',
                                        padding: '0.4rem 0.8rem',
                                        borderRadius: '8px',
                                        fontSize: '0.8rem',
                                        color: 'var(--text-muted)'
                                    }}>
                                        <span style={{ color: 'var(--secondary)' }}>{tech.icon}</span>
                                        {tech.name}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Divider */}
                        <div style={{ height: '1px', background: 'rgba(255,255,255,0.08)' }} />

                        {/* Authors & Affiliations */}
                        <div>
                            <h4 style={{ fontSize: '0.9rem', color: 'var(--secondary)', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '1rem', fontWeight: '700' }}>Authors & Affiliations</h4>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.2rem' }}>
                                {authors.map((author, index) => (
                                    <div key={index} style={{ display: 'flex', gap: '0.8rem', alignItems: 'flex-start' }}>
                                        <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: '2px', border: '1px solid rgba(255,255,255,0.1)' }}>
                                            <FaUser size={12} style={{ color: author.name === "Rishikesh Singh" ? 'var(--secondary)' : 'var(--text-muted)' }} />
                                        </div>
                                        <div>
                                            <div style={{ fontSize: '0.88rem', fontWeight: '700', color: author.name === "Rishikesh Singh" ? 'var(--secondary)' : '#fff' }}>
                                                {author.name} {author.name === "Rishikesh Singh" && "(You)"}
                                            </div>
                                            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '1px' }}>{author.degree}</div>
                                            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', opacity: 0.8, marginTop: '1px', lineHeight: '1.3' }}>{author.school}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                    </motion.div>

                    {/* Right Column: Timeline, Evaluation & Certificate */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

                        {/* Timeline / Progress */}
                        <motion.div 
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="glass-card research-sub-card"
                        >
                            <h4 style={{ fontSize: '0.85rem', color: 'var(--secondary)', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '1.2rem', fontWeight: '700' }}>R&D Submission Progress</h4>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', position: 'relative' }}>
                                {/* Central Line */}
                                <div style={{ position: 'absolute', top: '10px', bottom: '10px', left: '10px', width: '2px', background: 'rgba(255,255,255,0.06)' }} />
                                
                                {timeline.map((step, idx) => (
                                    <div key={idx} style={{ display: 'flex', gap: '1.2rem', alignItems: 'flex-start', position: 'relative' }}>
                                        {/* Status Node */}
                                        <div style={{ 
                                            width: '22px', 
                                            height: '22px', 
                                            borderRadius: '50%', 
                                            background: step.status === 'active' ? '#f59e0b' : 'rgba(96,165,250,0.1)', 
                                            border: step.status === 'active' ? '3px solid rgba(245,158,11,0.2)' : '1px solid rgba(96,165,250,0.4)',
                                            display: 'flex', 
                                            alignItems: 'center', 
                                            justifyContent: 'center', 
                                            zIndex: 1, 
                                            flexShrink: 0 
                                        }}>
                                            {step.status === 'completed' && <FaCheckCircle size={12} color="var(--secondary)" style={{ background: '#030305', borderRadius: '50%' }} />}
                                        </div>
                                        <div>
                                            <span style={{ fontSize: '0.85rem', fontWeight: step.status === 'active' ? '700' : '600', color: step.status === 'active' ? '#f59e0b' : 'var(--text-muted)' }}>
                                                {step.label}
                                            </span>
                                            {step.note && (
                                                <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.4)', marginTop: '2px' }}>
                                                    {step.note}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Evaluation & Simulation Metrics */}
                        <motion.div 
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="glass-card research-sub-card"
                        >
                            <h4 style={{ fontSize: '0.85rem', color: 'var(--secondary)', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '0.5rem', fontWeight: '700' }}>System Evaluation</h4>
                            <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '1.5rem', fontStyle: 'italic' }}>
                                Tested using a synthetic dataset of 10,000 simulated prisoner & case records (excluding live judicial integrations).
                            </p>
                            
                            {/* Metrics Grid */}
                            <div className="research-metrics-grid">
                                {metrics.map((metric, i) => (
                                    <div key={i} style={{ padding: '1rem', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.04)', borderRadius: '12px' }}>
                                        <div style={{ fontSize: '1.8rem', fontWeight: '900', color: '#fff', letterSpacing: '-1px', lineHeight: '1.1' }}>
                                            {metric.val}
                                        </div>
                                        <div style={{ fontSize: '0.78rem', fontWeight: '700', color: 'var(--secondary)', marginTop: '4px' }}>
                                            {metric.label}
                                        </div>
                                        <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '2px', lineHeight: '1.3' }}>
                                            {metric.desc}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* UTRC Coverage Stat */}
                            <div className="research-utrc-stat" style={{ padding: '1rem', background: 'rgba(96,165,250,0.04)', border: '1px solid rgba(96,165,250,0.1)', borderRadius: '12px' }}>
                                <div>
                                    <div style={{ fontSize: '0.78rem', fontWeight: '700', color: '#fff' }}>Simulated UTRC coverage</div>
                                    <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)', marginTop: '1px' }}>Identification matching improvement</div>
                                </div>
                                <div style={{ fontSize: '1.3rem', fontWeight: '800', color: 'var(--secondary)', textAlign: 'right' }}>
                                    3.2% → 84.7%
                                </div>
                            </div>
                        </motion.div>

                        {/* Certificate Card */}
                        <motion.div 
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                            className="glass-card research-cert-card"
                            style={{ 
                                border: '1px dashed rgba(96, 165, 250, 0.4)', 
                                background: 'rgba(96, 165, 250, 0.02)'
                            }}
                        >
                            <div style={{ 
                                width: '48px', 
                                height: '48px', 
                                borderRadius: '10px', 
                                background: 'rgba(239, 68, 68, 0.1)', 
                                border: '1px solid rgba(239, 68, 68, 0.2)',
                                display: 'flex', 
                                alignItems: 'center', 
                                justifyContent: 'center',
                                flexShrink: 0
                            }}>
                                <FaFilePdf size={22} color="#EF4444" />
                            </div>
                            <div style={{ flexGrow: 1, overflow: 'hidden' }}>
                                <div style={{ fontSize: '0.85rem', fontWeight: '700', color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                    ICETAI 2026 — Paper Acceptance
                                </div>
                                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                                    Status: <span style={{ color: '#f59e0b', fontWeight: '600' }}>Accepted with Revisions</span>
                                </div>
                            </div>
                            <button 
                                onClick={() => setIsModalOpen(true)}
                                style={{
                                    padding: '0.5rem 1rem',
                                    background: 'var(--secondary)',
                                    color: '#fff',
                                    border: 'none',
                                    borderRadius: '30px',
                                    fontSize: '0.75rem',
                                    fontWeight: '700',
                                    cursor: 'pointer',
                                    transition: '0.2s',
                                    whiteSpace: 'nowrap'
                                }}
                                onMouseOver={(e) => e.target.style.boxShadow = '0 0 15px rgba(96, 165, 250, 0.4)'}
                                onMouseOut={(e) => e.target.style.boxShadow = 'none'}
                            >
                                View Certificate
                            </button>
                        </motion.div>

                    </div>
                </div>
            </div>

            {/* inline PDF modal viewer */}
            <AnimatePresence>
                {isModalOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsModalOpen(false)}
                        style={{
                            position: 'fixed',
                            top: 0,
                            left: 0,
                            width: '100vw',
                            height: '100vh',
                            background: 'rgba(0, 0, 0, 0.85)',
                            backdropFilter: 'blur(10px)',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                            alignItems: 'center',
                            zIndex: 10000,
                            padding: '2rem',
                            cursor: 'zoom-out'
                        }}
                    >
                        <style>{`
                            * { cursor: auto !important; }
                        `}</style>
                        <div 
                            onClick={(e) => e.stopPropagation()}
                            style={{ maxHeight: '90vh', maxWidth: '1100px', width: '100%', background: 'var(--bg-main)', borderRadius: '16px', overflow: 'hidden', display: 'flex', flexDirection: 'column', boxShadow: '0 0 50px rgba(0,0,0,0.5)', cursor: 'default' }}
                        >
                            <div style={{ padding: '1.2rem 2rem', borderBottom: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--glass-bg)' }}>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                                    <h3 style={{ margin: 0, fontSize: '1.3rem', color: '#fff', fontWeight: '700' }}>NyayaSetu Paper Acceptance Certificate</h3>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '0.85rem', color: 'var(--secondary)', opacity: 0.9 }}>
                                        <span>Paper ID: ICETAI26_070</span>
                                        <span style={{ padding: '0.1rem 0.5rem', background: 'rgba(245, 158, 11, 0.15)', borderRadius: '4px', fontSize: '0.75rem', color: '#f59e0b', fontWeight: '600' }}>Accepted with Revisions</span>
                                    </div>
                                </div>
                                <button 
                                    onClick={() => setIsModalOpen(false)}
                                    style={{ background: 'rgba(255, 255, 255, 0.1)', border: 'none', color: '#fff', width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: '0.2s' }}
                                    onMouseOver={(e) => e.target.style.background = 'rgba(239, 68, 68, 0.6)'}
                                    onMouseOut={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.1)'}
                                    aria-label="Close modal"
                                >
                                    <FaTimes size={18} style={{ pointerEvents: 'none' }} />
                                </button>
                            </div>
                            
                            <div style={{ flexGrow: 1, height: '70vh', backgroundColor: '#1a1a1a', display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '0' }}>
                                <iframe
                                    src={`${researchPaperCert}#toolbar=0`}
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                        border: 'none',
                                        background: '#fff',
                                        transform: 'scale(1.02)',
                                        transformOrigin: 'center'
                                    }}
                                    title="NyayaSetu Acceptance Certificate"
                                />
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Research;
