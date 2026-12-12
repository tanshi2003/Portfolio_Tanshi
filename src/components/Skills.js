import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  FaReact, FaHtml5, FaCss3Alt, FaJsSquare, FaNodeJs, FaPython,
  FaBrain, FaRobot, FaGitAlt, FaTerminal, FaNetworkWired, FaChartLine, FaCode, FaDatabase, FaProjectDiagram
} from 'react-icons/fa';
import {
  SiNextdotjs, SiDjango, SiCplusplus, SiScikitlearn, SiGithub, SiMysql,
  SiExpress, SiFastapi, SiStreamlit, SiTailwindcss
} from 'react-icons/si';

const projectLinkedTechs = {
  React: 1,
  HTML5: 4,
  CSS3: 4,
  JavaScript: 5,
  'Node.js': 2,
  Express: 2,
  Python: 6,
  Django: 2,
  FastAPI: 1,
  MySQL: 3,
  'REST APIs': 1,
  'Gemini API': 1,
  FFmpeg: 1,
};

const groups = [
  {
    code: '01',
    title: 'Frontend',
    subtitle: 'Interfaces, design systems & interactive UI',
    icon: <FaReact />,
    skills: [
      ['React', <FaReact />],
      ['Next.js', <SiNextdotjs />],
      ['HTML5', <FaHtml5 />],
      ['CSS3', <FaCss3Alt />],
      ['JavaScript', <FaJsSquare />],
      ['Tailwind CSS', <SiTailwindcss />],
    ],
  },
  {
    code: '02',
    title: 'Backend',
    subtitle: 'APIs, application servers & data storage',
    icon: <FaDatabase />,
    skills: [
      ['Node.js', <FaNodeJs />],
      ['Express', <SiExpress />],
      ['Python', <FaPython />],
      ['Django', <SiDjango />],
      ['FastAPI', <SiFastapi />],
      ['MySQL', <SiMysql />],
      ['PostgreSQL', <FaDatabase />],
      ['Supabase', <FaDatabase />],
      ['Redis', <FaDatabase />],
      ['REST APIs', <FaNetworkWired />],
    ],
  },
  {
    code: '03',
    title: 'Programming Languages',
    subtitle: 'Core languages across systems & web',
    icon: <FaCode />,
    skills: [
      ['C', <FaCode />],
      ['C++', <SiCplusplus />],
      ['Python', <FaPython />],
      ['JavaScript', <FaJsSquare />],
    ],
  },
  {
    code: '04',
    title: 'AI, Data & Tools',
    subtitle: 'NLP, LLM workflows, analytics & dev tooling',
    icon: <FaBrain />,
    skills: [
      ['spaCy', <FaBrain />],
      ['NLTK', <FaBrain />],
      ['scikit-learn', <SiScikitlearn />],
      ['Gemini API', <FaRobot />],
      ['RAG', <FaBrain />],
      ['LangChain', <FaProjectDiagram />],
      ['LangGraph', <FaProjectDiagram />],
      ['LLM Evaluation', <FaBrain />],
      ['Streamlit', <SiStreamlit />],
      ['Power BI', <FaChartLine />],
      ['Git', <FaGitAlt />],
      ['GitHub', <SiGithub />],
      ['CI/CD', <FaNetworkWired />],
      ['VS Code', <FaTerminal />],
      ['FFmpeg', <FaCode />],
    ],
  },
];

export default function Skills({ onSelectTech }) {
  const reduceMotion = useReducedMotion();
  const [activeGroup, setActiveGroup] = useState('All');

  const totalCount = useMemo(
    () => groups.reduce((sum, group) => sum + group.skills.length, 0),
    []
  );

  const visibleGroups = useMemo(
    () => (activeGroup === 'All' ? groups : groups.filter((group) => group.title === activeGroup)),
    [activeGroup]
  );

  return (
    <section className="skills" id="skills">
      <div className="skills-shell">
        <div className="skills-heading">
          <div className="skills-heading-copy">
            <span className="skills-kicker">SKILLS &amp; TECHNOLOGIES</span>
            <h2 className="skills-title">My tech <em>stack.</em></h2>
            <p>A toolkit shaped by building real projects, experimenting with ideas, and learning by doing.</p>
          </div>

          <div className="skills-filter-bar" role="tablist" aria-label="Filter tech stack by category">
            <button
              type="button"
              role="tab"
              aria-selected={activeGroup === 'All'}
              className={`skills-filter-btn ${activeGroup === 'All' ? 'active' : ''}`}
              onClick={() => setActiveGroup('All')}
            >
              <span>All</span>
              <small>{String(totalCount).padStart(2, '0')}</small>
            </button>
            {groups.map((group) => (
              <button
                key={group.title}
                type="button"
                role="tab"
                aria-selected={activeGroup === group.title}
                className={`skills-filter-btn ${activeGroup === group.title ? 'active' : ''}`}
                onClick={() => setActiveGroup(group.title)}
              >
                <span>{group.title}</span>
                <small>{String(group.skills.length).padStart(2, '0')}</small>
              </button>
            ))}
          </div>
        </div>

        <div className="skills-rows">
          <AnimatePresence mode="popLayout">
            {visibleGroups.map((group) => (
              <motion.article
                layout={!reduceMotion}
                className="skills-row"
                key={group.title}
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: reduceMotion ? 0 : 0.26 }}
              >
                <div className="skills-row-meta">
                  <div className="skills-row-top">
                    <span className="skills-row-code">{group.code}</span>
                    <span className="skills-row-icon" aria-hidden="true">{group.icon}</span>
                    <span className="skills-row-count">{String(group.skills.length).padStart(2, '0')}</span>
                  </div>
                  <h3>{group.title}</h3>
                  <p>{group.subtitle}</p>
                </div>

                <div className="skills-pill-list">
                  {group.skills.map(([name, icon]) => {
                    const projectCount = projectLinkedTechs[name];
                    if (projectCount) {
                      return (
                        <button
                          type="button"
                          className="skills-pill is-linked"
                          key={name}
                          onClick={() => onSelectTech?.(name)}
                          title={`View ${projectCount} project${projectCount === 1 ? '' : 's'} using ${name}`}
                          aria-label={`View ${projectCount} project${projectCount === 1 ? '' : 's'} using ${name}`}
                        >
                          <span className="skills-pill-icon" aria-hidden="true">{icon}</span>
                          <span className="skills-pill-name">{name}</span>
                          <span className="skills-pill-arrow" aria-hidden="true">↗</span>
                        </button>
                      );
                    }
                    return (
                      <div className="skills-pill" key={name}>
                        <span className="skills-pill-icon" aria-hidden="true">{icon}</span>
                        <span className="skills-pill-name">{name}</span>
                      </div>
                    );
                  })}
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        <div className="skills-bottom-note">
          <span>TOOLS I USE TO MAKE THINGS WORK</span>
          <span className="skills-bottom-hint">TECHS WITH ↗ JUMP TO MATCHING PROJECTS</span>
        </div>
      </div>
    </section>
  );
}
