import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const experiences = [
  {
    index: '01', current: true, role: 'Software Development & Automation',
    company: 'QualityAI (formerly Qualitest)', client: 'Google project', duration: 'Feb 2026 – Present',
    points: [
      'Build internal web applications and workflow automation using React, TypeScript, JavaScript, Google Apps Script, and Google Workspace APIs.',
      'Develop project monitoring dashboards with live data views, ownership tracking, project health metrics, and automated reporting workflows.',
      'Contribute to AI/LLM evaluation and data validation pipelines, improving data quality and operational reliability.',
    ],
  },
  {
    index: '02', current: false, role: 'Full Stack Developer Intern',
    company: 'Pedestal Techno World Pvt. Ltd.', duration: 'Jan 2025 – Jun 2025',
    points: [
      'Developed frontend and backend features for web applications using React.js and Node.js.',
      'Contributed across the product lifecycle, from requirement analysis and implementation to testing, deployment, and bug fixes.',
      'Worked with APIs, Git, Render, and Netlify to ship and maintain application features.',
    ],
  },
];

export default function Experience() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="experience-v2" id="experience">
      <div className="about-v2-shell">
        <header className="about-v2-experience-heading">
          <div>
            <span className="about-v2-kicker">02 / THE JOURNEY</span>
            <h3>Experience</h3>
            <p className="experience-v2-intro">The teams, products, and real-world problems that have shaped my engineering journey.</p>
          </div>
          <span className="about-v2-period">2025 — PRESENT</span>
        </header>

        <div className="about-v2-roles">
          {experiences.map((exp, index) => (
            <motion.article
              className={'about-v2-role ' + (exp.current ? 'is-current' : '')}
              key={exp.index}
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: reduceMotion ? 0 : 0.42, delay: reduceMotion ? 0 : index * 0.08 }}
            >
              <div className="about-v2-role-index">{exp.index}</div>
              <div className="about-v2-role-main">
                <div className="about-v2-role-top">
                  <div>
                    <h4>{exp.role}{exp.current && <em>Now</em>}</h4>
                    <p>{exp.company}{exp.client && <span>{exp.client}</span>}</p>
                  </div>
                  <time>{exp.duration}</time>
                </div>
                <ul>{exp.points.map((point) => <li key={point}>{point}</li>)}</ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
