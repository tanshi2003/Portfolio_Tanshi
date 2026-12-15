import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const experiences = [
  {
    index: '01',
    current: false,
    role: 'Global Scale & Language Specialist (SLS)',
    company: 'Qualitest Group',
    client: 'Google project',
    duration: 'Feb 2026 – Feb 2027',
    toolkit: ['JavaScript', 'HTML / CSS', 'Apps Script', 'LLM evaluation'],
    points: [
      'Work across AI, data, and product systems, supporting feature validation, testing, and quality optimisation for global-scale applications.',
      'Contribute to AI training workflows, LLM evaluation, and data validation to improve the reliability and quality of model and product experiences.',
      'Build and maintain internal web tools and workflow automations using JavaScript, HTML, CSS, Google Apps Script, and Google Workspace tools.',
    ],
  },
  {
    index: '02',
    current: false,
    role: 'Full Stack Developer Intern',
    company: 'Pedestal Techno World Pvt. Ltd.',
    duration: 'Jan 2025 – Jun 2025',
    toolkit: ['React', 'Node.js', 'Git', 'Render', 'Netlify'],
    points: [
      'Developed frontend and backend features for web applications using React.js and Node.js.',
      'Worked across application requirements, implementation, API integration, testing, deployment, and bug fixes.',
      'Used Git and deployment platforms including Render and Netlify to ship and maintain application features.',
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
          <span className="about-v2-period">2025 — 2027</span>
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
                    <h4>{exp.role}</h4>
                    <p>{exp.company}{exp.client && <span>{exp.client}</span>}</p>
                  </div>
                  <time>{exp.duration}</time>
                </div>
                <ul>{exp.points.map((point) => <li key={point}>{point}</li>)}</ul>
                <div className="experience-v2-toolkit" role="list" aria-label="Technologies and workflows">
                  {exp.toolkit.map((item) => <span role="listitem" key={item}>{item}</span>)}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
