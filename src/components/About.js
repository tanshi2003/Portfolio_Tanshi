import React from 'react';
import { FaDownload, FaArrowUpRightFromSquare, FaBolt, FaUsers, FaChartLine } from 'react-icons/fa6';
import { skillCount } from './Skills';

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
  { value: '10', label: 'Projects showcased', href: '#projects', hint: 'Explore selected work' },
  { value: '2025', label: 'B.Tech graduate', href: '#experience', hint: 'View education & experience' },
  { value: String(skillCount), label: 'Technologies known', href: '#skills', hint: 'Explore the tech stack' },
  { value: '03', label: 'Core focus areas', href: '#services', hint: 'Explore core services' },
];

export default function About() {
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
              <dl>
                {profileFacts.map((fact) => (
                  <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>
                ))}
              </dl>
            </div>
          </aside>

          <div className="about-v2-intro-content">
            <p className="about-v2-statement">I'm a software engineer working across <strong>full-stack development</strong>, <strong>AI-driven systems</strong>, and <strong>workflow automation</strong>.</p>
            <p className="about-v2-description">I enjoy taking an idea from a rough sketch to a working product. I build web applications, explore AI-powered solutions, and create practical automations that make complex workflows simpler.</p>
            <div className="about-v2-stats" aria-label="At a glance">
              {stats.map((stat) => (
                <a className="about-v2-stat about-v2-stat-link" href={stat.href} key={stat.label} aria-label={stat.label + '. ' + stat.hint}>
                  <b>{stat.value}</b>
                  <span>{stat.label}</span>
                  <small>{stat.hint} <FaArrowUpRightFromSquare aria-hidden="true" /></small>
                </a>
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

      </div>
    </section>
  );
}
