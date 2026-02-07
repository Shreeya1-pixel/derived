import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield, Lock, Zap, BarChart3, ChevronRight } from 'lucide-react';
import './LandingPage.css';

const LandingPage = () => {
    const navigate = useNavigate();

    return (
        <div className="landing-container">
            <div className="landing-content">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="hero-section"
                >
                    <div className="badge">
                        <Shield size={14} className="badge-icon" />
                        <span>Next-Gen Security Guard</span>
                    </div>

                    <h1 className="hero-title">
                        Secure<span className="accent">C</span>
                    </h1>

                    <p className="hero-subtitle">
                        The world's most advanced AI-powered security analysis engine.
                        Protect your code, infrastructure, and architecture with multi-agent intelligence.
                    </p>

                    <div className="hero-actions">
                        <button
                            className="primary-btn"
                            onClick={() => navigate('/add-artifact')}
                        >
                            Get Started Free
                            <ChevronRight size={18} />
                        </button>
                        <button
                            className="secondary-btn"
                            onClick={() => navigate('/overview')}
                        >
                            View Dashboard
                        </button>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4, duration: 1 }}
                    className="feature-grid"
                >
                    <div className="feature-card">
                        <div className="feature-icon-wrapper">
                            <Lock className="feature-icon" color="#10b981" />
                        </div>
                        <h3>Code Sanitization</h3>
                        <p>Real-time analysis of code snippets to detect vulnerabilities before they hit production.</p>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon-wrapper">
                            <Zap className="feature-icon" color="#3b82f6" />
                        </div>
                        <h3>AI WAF Guard</h3>
                        <p>Advanced input, output, and behavior guards powered by LLM agents.</p>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon-wrapper">
                            <BarChart3 className="feature-icon" color="#8b5cf6" />
                        </div>
                        <h3>SOC Alerts</h3>
                        <p>Intelligent threat prioritization and notification system integrated with Slack.</p>
                    </div>
                </motion.div>
            </div>

            <div className="blob blob-1"></div>
            <div className="blob blob-2"></div>
        </div>
    );
};

export default LandingPage;
