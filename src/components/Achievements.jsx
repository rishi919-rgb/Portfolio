import React from 'react';
import { motion } from 'framer-motion';
import { FaTrophy, FaStar, FaMedal } from 'react-icons/fa';

const Achievements = () => {
    const achievements = [
        {
            icon: <FaMedal color="#22c55e" />,
            title: "🏆 2nd Place — Craftathon 2026",
            desc: "Secured 2nd in the GreenTech domain and ranked 10th overall out of 131 teams at Gandhinagar University's 36-hour hackathon with Fasal Rakshak.",
            date: "April 2026"
        },
        {
            icon: <FaTrophy color="#2BA8A2" />,
            title: "Hackarambh 2026 Submission — Continuum",
            desc: "Designed and built Continuum, a backend-specific AI agent platform leveraging Vectorize Hindsight memory and cascadeflow runtime model routing, resolving state-loss and budget control challenges for AI agents.",
            date: "July 2026"
        },
        {
            icon: <FaTrophy color="#3b82f6" />,
            title: "National Finalist — BIOTHON 2026",
            desc: "Led team 'PseudoCode' to qualify as a National Finalist in Round 2 of BIOTHON 2026, presenting a specialized bioinformatics solution at the Grand Finale at Marwadi University, Gujarat.",
            date: "July 2026"
        },
        {
            icon: <FaStar color="#f43f5e" />,
            title: "Research Paper Submission — NyayaSetu",
            desc: "Co-authored and submitted a research paper titled 'NyayaSetu: An Integrated Full-Stack Web Platform for Automated Undertrial Prisoner Legal Aid Matching, Default Bail Eligibility Detection, and Case Tracking' detailing automated legal assistant workflows.",
            date: "2026"
        },
        {
            icon: <FaTrophy color="#f59e0b" />,
            title: "OpenCode'25 Finalist",
            desc: "Reached the final evaluation stage for OpenCode 2025 at IIIT Allahabad — a highly competitive open-source hackathon.",
            date: "Early 2025"
        },
        {
            icon: <FaStar color="#6366f1" />,
            title: "Dev Heat — IIIT Surat",
            desc: "Participated in Dev Heat Hackathon (Spring Fiesta) at IIIT Surat, building 'Debate AI' — an LLM-powered structured academic debate agent.",
            date: "2025"
        }
    ];

    return (
        <section id="achievements" className="section-padding">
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
                        }}>MILESTONES</span>
                        <h2 className="section-title" style={{ marginTop: '0.5rem', fontWeight: '900' }}>Achievements</h2>
                    </div>
                </center>

                <div className="mobile-carousel" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
                    {achievements.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="glass-card mobile-carousel-card"
                            style={{
                                display: 'flex',
                                alignItems: 'flex-start',
                                gap: '1.5rem',
                                padding: '2rem'
                            }}
                        >
                            <div style={{
                                width: '50px',
                                height: '50px',
                                borderRadius: '50%',
                                background: 'rgba(255,255,255,0.05)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '1.5rem',
                                flexShrink: 0
                            }}>
                                {item.icon}
                            </div>
                            <div>
                                <h3 style={{ fontSize: '1.2rem', color: 'var(--text-main)', marginBottom: '0.5rem' }}>{item.title}</h3>
                                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.5', marginBottom: '0.5rem' }}>{item.desc}</p>
                                <span style={{ fontSize: '0.8rem', color: 'var(--secondary)', fontWeight: '600' }}>{item.date}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Achievements;
