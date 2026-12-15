import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FaDownload, FaArrowUpRightFromSquare, FaBolt, FaUsers, FaChartLine } from 'react-icons/fa6';

const highlights = [
  { icon: <FaBolt />, label: 'Product-minded' },
  { icon: <FaUsers />, label: 'End-to-end ownership' },
  { icon: <FaChartLine />, label: 'Always evolving' },
];

const profileFacts = [
  { label: 'Focus', value: 'Full-stack + AI' },
  { label: 'Approach', value: 'Build. Learn. Improve.' },
  { label: 'Strength', value: 'End-to-end ownership' },
];

const stats = [
  { value: '02', label: 'Roles so far' },
  { value: 'AI + Web', label: 'Working across' },
  { value: '2025', label: 'Building since' },
];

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

export default function About() {
  const reduceMotion = useReducedMotion();
  return (
    <section className="about about-v2" id="about">
      <div className="about-v2-shell">
        <header className="about-v2-heading">
          <div>
            <span className="about-v2-kicker">A LITTLE ABOUT ME</span>
            <h2>Curious by nature.<br /><em>Engineer</em> by choice.</h2>
          </div>
          <p className="about-v2-heading-note">I like building things that solve real problems, feel effortless to use, and work beautifully behind the scenes.</p>
        </header>

        <div className="about-v2-intro">
          <aside className="about-v2-profile" aria-label="Profile overview">
            <div className="about-v2-photo-wrap">
              <img src={`${process.env.PUBLIC_URL}/images/tanshi.jpg`} alt="Tanshi Khandelwal" />
              <span className="about-v2-index">01 / PROFILE</span>
            </div>
            <div className="about-v2-profile-body">
              <p className="about-v2-name">Tanshi Khandelwal</p>
              <strong className="about-v2-signature">T.K.</strong>
              <dl>
                {profileFacts.map((fact) => (
                  <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>
                ))}
              </dl>
            </div>
          </aside>

          <div className="about-v2-intro-content">
            <p className="about-v2-statement">I'm a software engineer working across <strong>full-stack development</strong>, <strong>AI-driven systems</strong>, and <strong>workflow automation</strong>.</p>
            <p className="about-v2-description">I enjoy taking an idea from a rough sketch to a working product. My experience spans building web applications, creating practical internal tools for Google project workflows, and supporting LLM evaluation at QualityAI.</p>
            <div className="about-v2-stats" aria-label="At a glance">
              {stats.map((stat) => (
                <div className="about-v2-stat" key={stat.label}>
                  <b>{stat.value}</b>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
            <div className="about-v2-actions">
              <a href={process.env.PUBLIC_URL + '/resume.pdf'} className="about-v2-resume" target="_blank" rel="noreferrer">
                <FaDownload aria-hidden="true" /> Download resume <FaArrowUpRightFromSquare aria-hidden="true" />
              </a>
              <div className="about-v2-highlights">
                {highlights.map((item) => <span key={item.label}><i>{item.icon}</i>{item.label}</span>)}
              </div>
            </div>
          </div>
        </div>

        <div className="about-v2-experience">
          <div className="about-v2-experience-heading">
            <div>
              <span className="about-v2-kicker">02 / THE JOURNEY</span>
              <h3>Where I've worked</h3>
            </div>
            <span className="about-v2-period">2025 — PRESENT</span>
          </div>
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
                      <h4>
                        {exp.role}
                        {exp.current && <em>Now</em>}
                      </h4>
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
      </div>
    </section>
  );
}
