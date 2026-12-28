import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaYoutube, FaFileAlt } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';
import { TypeAnimation } from 'react-type-animation';
import landingPhoto from '../assets/Images/landing_photo.jpeg';


const Hero = () => {

    return (
        <>
        <style>{`
            .hero-actions {
                display: flex;
                gap: 1.2rem;
                align-items: center;
                flex-wrap: wrap;
            }
            .hero-divider {
                width: 1px;
                height: 30px;
                background: var(--glass-border);
                margin: 0 0.5rem;
            }
            .hero-social-icons {
                display: flex;
                gap: 1.5rem;
                align-items: center;
            }
            @media (max-width: 576px) {
                .hero-actions {
                    flex-direction: column;
                    align-items: center;
                    gap: 1.2rem;
                    width: 100%;
                }
                .hero-divider {
                    display: none;
                }
                .hero-social-icons {
                    justify-content: center;
                    width: 100%;
                }
                .hero-actions a.btn-primary {
                    width: 100% !important;
                    text-align: center;
                    justify-content: center;
                }
            }
        `}</style>
        <section id="hero" style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            overflow: 'hidden',
            paddingTop: '80px',
            paddingBottom: '2rem',
        }}>
            <div className="container-width grid-halves hero-grid" style={{
                display: 'grid',
                gridTemplateColumns: '1.2fr 0.8fr',
                gap: '4rem',
                alignItems: 'center',
                padding: '0 2rem',
                width: '100%',
            }}>
                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    style={{ textAlign: 'left', zIndex: 10 }}
                >
                    <div style={{
                        display: 'inline-block',
                        padding: '0.4rem 1rem',
                        background: 'rgba(96, 165, 250, 0.1)',
                        border: '1px solid rgba(96, 165, 250, 0.2)',
                        borderRadius: '50px',
                        color: 'var(--secondary)',
                        fontSize: '0.85rem',
                        fontWeight: '600',
                        marginBottom: '1.5rem'
                    }}>
                        Available for Projects
                    </div>

                    <h1 style={{
                        fontSize: 'clamp(2rem, 7vw, 4rem)',
                        fontWeight: '900',
                        lineHeight: '1.1',
                        marginBottom: '1rem',
                        color: 'var(--text-main)',
                        letterSpacing: '-1px'
                    }}>
                        Rishikesh Singh.
                    </h1>

                    <h2 style={{
                        fontSize: 'clamp(1.2rem, 4vw, 2.2rem)',
                        fontWeight: '500',
                        color: 'var(--text-muted)',
                        marginBottom: '1.2rem',
                        minHeight: '40px'
                    }}>
                        <TypeAnimation
                            sequence={[
                                'Full Stack Developer',
                                1000,
                                'UI/UX Enthusiast',
                                1000,
                                'Open Source Contributor',
                                1000,
                            ]}
                            wrapper="span"
                            speed={50}
                            repeat={Infinity}
                            style={{ display: 'inline-block' }}
                        />
                    </h2>

                    <p style={{
                        fontSize: 'clamp(0.95rem, 1.8vw, 1.05rem)',
                        color: 'var(--text-muted)',
                        lineHeight: '1.65',
                        maxWidth: '560px',
                        marginBottom: '2rem',
                    }}>
                        Software engineer building full-stack and AI systems with React, Node.js, TypeScript, and Python. Official <strong style={{ color: 'var(--text-main)', fontWeight: 600 }}>FOSSASIA</strong> member and open-source contributor to <strong style={{ color: 'var(--text-main)', fontWeight: 600 }}>Apache</strong> (Cordova, Kvrocks) and <strong style={{ color: 'var(--text-main)', fontWeight: 600 }}>AOSSIE</strong>, alongside ICETAI&nbsp;2026–accepted research.
                    </p>

                    <div className="hero-actions">
                        <a 
                            href="/Rishikesh_Singh_Resume.pdf" 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="btn-primary" 
                            style={{ cursor: 'pointer' }}
                        >
                            <FaFileAlt /> View Resume
                        </a>

                        <div className="hero-divider"></div>

                        <div className="hero-social-icons">
                            <a href="https://github.com/rishi919-rgb" target="_blank" rel="noopener noreferrer" aria-label="Rishikesh Singh GitHub Profile" title="GitHub"
                                style={{ color: 'var(--text-muted)', fontSize: '1.8rem', transition: 'color 0.2s' }}
                                onMouseEnter={(e) => e.target.style.color = 'var(--text-main)'}
                                onMouseLeave={(e) => e.target.style.color = 'var(--text-muted)'}
                            >
                                <FaGithub />
                            </a>
                            <a href="https://leetcode.com/u/rishi919/" target="_blank" rel="noopener noreferrer" aria-label="Rishikesh Singh LeetCode Profile" title="LeetCode"
                                style={{ color: 'var(--text-muted)', fontSize: '1.8rem', transition: 'color 0.2s' }}
                                onMouseEnter={(e) => e.target.style.color = '#FFA116'}
                                onMouseLeave={(e) => e.target.style.color = 'var(--text-muted)'}
                            >
                                <SiLeetcode />
                            </a>
                            <a href="https://youtube.com/@rishikesh919?si=pFxVoG8UK41t6pYE" target="_blank" rel="noopener noreferrer" aria-label="Rishikesh Singh YouTube Channel" title="YouTube"
                                style={{ color: 'var(--text-muted)', fontSize: '1.8rem', transition: 'color 0.2s' }}
                                onMouseEnter={(e) => e.target.style.color = '#FF0000'}
                                onMouseLeave={(e) => e.target.style.color = 'var(--text-muted)'}
                            >
                                <FaYoutube />
                            </a>
                        </div>
                    </div>
                </motion.div>

                {/* Hero Image */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 30 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    style={{
                        position: 'relative',
                        display: 'flex',
                        justifyContent: 'center',
                    }}
                >
                    <div style={{
                        position: 'relative',
                        width: '100%',
                        maxWidth: '380px',
                        height: 'clamp(300px, 50vw, 450px)',
                        borderRadius: '24px',
                        overflow: 'hidden',
                        border: '1px solid var(--glass-border)',
                        boxShadow: '20px 20px 60px rgba(0,0,0,0.4)',
                    }}>
                        <div style={{
                            position: 'absolute',
                            inset: 0,
                            background: 'linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 40%)',
                            zIndex: 1
                        }}></div>

                        <img
                            src={landingPhoto}
                            alt="Rishikesh Singh — Full Stack Developer Portfolio"
                            decoding="async"
                            fetchPriority="high"
                            style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                                objectPosition: 'center 18%'
                            }}
                        />
                    </div>
                </motion.div>
            </div>
        </section>
        </>
    );
};

export default Hero;
