import React from 'react';
import {
    FaDownload, FaBuilding, FaCalendarAlt, FaArrowUpRightFromSquare,
    FaBolt, FaUsers, FaChartLine
} from 'react-icons/fa';

const highlights = [
    { icon: <FaBolt />, label: 'Quick to learn' },
    { icon: <FaUsers />, label: 'Team contributor' },
    { icon: <FaChartLine />, label: 'Growth focused' },
];

const experiences = [
    {
        number: '01',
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
        number: '02',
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

export default function About() {
    return (
        <section className="about about-redesign" id="about">
            <div className="max-width about-redesign-shell">
                <div className="about-redesign-heading">
                    <span className="about-redesign-kicker">A LITTLE ABOUT ME <i /></span>
                    <h2 className="about-redesign-title">Curiosity first.<br /><em>Engineering</em> always.</h2>
                    <p className="about-redesign-index">PROFILE / 01</p>
                </div>

                <div className="about-redesign-intro">
                    <div className="about-intro-label"><span>01</span> THE SHORT VERSION</div>
                    <div className="about-intro-copy">
                        <p>I'm a Software Engineer working across <strong>AI-driven systems, web development, and workflow automation.</strong> I enjoy turning complex processes into useful products, building clean interfaces, and finding smarter ways to get work done.</p>
                        <div className="about-redesign-highlights">
                            {highlights.map((item) => (
                                <span className="about-redesign-highlight" key={item.label}>{item.icon}{item.label}</span>
                            ))}
                        </div>
                        <a href={`${process.env.PUBLIC_URL}/resume.pdf`} className="about-redesign-cv" target="_blank" rel="noreferrer">
                            <FaDownload /> Download CV <FaArrowUpRightFromSquare className="about-cv-arrow" />
                        </a>
                    </div>
                </div>

                <div className="about-redesign-experience">
                    <div className="about-experience-heading">
                        <span className="about-intro-label"><span>02</span> WHERE I'VE WORKED</span>
                        <h3>Experience<span>.</span></h3>
                    </div>
                    <div className="about-redesign-timeline">
                        {experiences.map((exp) => (
                            <article className="about-timeline-entry" key={exp.number}>
                                <div className="about-timeline-number">{exp.number}</div>
                                <div className="about-timeline-main">
                                    <div className="about-timeline-top">
                                        <div>
                                            <h4>{exp.role}</h4>
                                            <p className="about-timeline-company"><FaBuilding /> {exp.company}{exp.client ? ` · ${exp.client}` : ''}</p>
                                        </div>
                                        <span className="about-timeline-date"><FaCalendarAlt /> {exp.duration}</span>
                                    </div>
                                    <ul>{exp.points.map((point) => <li key={point}>{point}</li>)}</ul>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
