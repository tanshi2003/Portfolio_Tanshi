import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  FaDownload,
  FaBriefcase,
  FaBuilding,
  FaCalendarAlt,
  FaBolt,
  FaUsers,
  FaChartLine,
} from 'react-icons/fa';

const highlights = [
  { icon: <FaBolt />, label: 'Product builder' },
  { icon: <FaUsers />, label: 'End-to-end ownership' },
  { icon: <FaChartLine />, label: 'Always learning' },
];

const experiences = [
  {
    index: '01',
    current: true,
    role: 'Software Development & Automation',
    company: 'QualityAI (formerly Qualitest)',
    client: 'Client: Google',
    duration: 'Feb 2026 – Present',
    points: [
      'Engineered internal web applications and workflow automation solutions using React, TypeScript, JavaScript, Google Apps Script, and Google Workspace APIs.',
      'Developed interactive project monitoring dashboards featuring dynamic data rendering, project health metrics, ownership tracking, priority management, and workflow status visualization.',
      'Integrated Google Sheets as a data source, implementing automated data processing, synchronization, and reporting workflows to streamline project tracking and reduce manual operations.',
      'Supported AI/LLM evaluation and data validation pipelines, contributing to data quality, reporting reliability, and operational process optimization.',
    ],
  },
  {
    index: '02',
    current: false,
    role: 'Full Stack Developer Intern',
    company: 'Pedestal Techno World Pvt. Ltd.',
    duration: 'Jan 2025 – Jun 2025',
    points: [
      'Collaborated on real-world web applications using Node.js and React.js, contributing to both frontend and backend modules.',
      'Gained hands-on experience across the full product lifecycle, including requirement analysis, development, testing, deployment, and bug fixes.',
      'Worked with Git, APIs, and cloud deployment platforms including Render and Netlify to deliver production-ready features.',
      'Developed strong problem-solving, communication, and collaboration skills by working closely with senior developers and clients.',
    ],
  },
];

const About = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section className="about" id="about">
      <div className="max-width">
        <div className="section-heading about-heading">
          <div>
            <span className="section-kicker">PROFILE &amp; EXPERIENCE</span>
            <h2 className="title">About <span>me</span></h2>
          </div>
          <p className="section-heading-note">
            Building reliable interfaces, practical automation, and AI-assisted workflows.
          </p>
        </div>

        <div className="about-grid">
          <motion.aside
            className="about-summary"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: reduceMotion ? 0 : 0.42 }}
          >
            <div className="about-summary-status">
              <span className="about-status-dot" aria-hidden="true" />
              <span>SOFTWARE ENGINEER / PRODUCT & AUTOMATION</span>
            </div>
            <h3 className="about-summary-heading">Engineering with intent</h3>
            <p>
              I'm a software engineer working across full-stack development, AI-driven systems, and workflow automation. I enjoy turning ideas into useful products, building reliable interfaces, and improving the systems behind them. My work spans product development, Google project workflows, and LLM evaluation at QualityAI.
            </p>
            <div className="about-pills">
              {highlights.map((item) => (
                <span className="about-pill" key={item.label}>
                  <span aria-hidden="true">{item.icon}</span>
                  {item.label}
                </span>
              ))}
            </div>
            <a href={`${process.env.PUBLIC_URL}/resume.pdf`} className="about-cv-btn" target="_blank" rel="noreferrer">
              <FaDownload aria-hidden="true" />
              <span>Download CV</span>
            </a>
          </motion.aside>

          <div className="about-experience">
            <div className="about-exp-header">
              <h3 className="about-exp-heading">Professional Experience</h3>
              <span className="about-exp-meta">02 ROLES · 2025 – PRESENT</span>
            </div>

            <div className="exp-list">
              {experiences.map((exp, idx) => (
                <motion.article
                  className={`exp-card ${exp.current ? 'is-current' : ''}`}
                  key={`${exp.role}-${exp.company}`}
                  initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.16 }}
                  transition={{ duration: reduceMotion ? 0 : 0.42, delay: reduceMotion ? 0 : idx * 0.08 }}
                >
                  <div className="exp-rail" aria-hidden="true">
                    <span className="exp-node">
                      <FaBriefcase />
                    </span>
                  </div>

                  <div className="exp-body">
                    <div className="exp-card-top">
                      <div className="exp-heading-text">
                        <div className="exp-title-row">
                          <span className="exp-index">{exp.index}</span>
                          <h4 className="exp-role">{exp.role}</h4>
                        </div>
                        <p className="exp-company">
                          <FaBuilding aria-hidden="true" />
                          <span>{exp.company}</span>
                          {exp.client && <span className="exp-client-tag">{exp.client}</span>}
                        </p>
                      </div>
                      <span className="exp-duration">
                        {exp.current && <i className="exp-live-dot" aria-hidden="true" />}
                        <FaCalendarAlt aria-hidden="true" />
                        <span>{exp.duration}</span>
                      </span>
                    </div>

                    <ul className="exp-points">
                      {exp.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
