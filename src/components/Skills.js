import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  FaReact, FaHtml5, FaCss3Alt, FaJsSquare, FaNodeJs, FaPython, FaBrain,
  FaRobot, FaGitAlt, FaTerminal, FaNetworkWired, FaChartLine, FaCode,
  FaDatabase, FaProjectDiagram, FaServer, FaMobileAlt, FaFilm, FaShieldAlt
} from 'react-icons/fa';
import {
  SiNextdotjs, SiDjango, SiCplusplus, SiScikitlearn, SiGithub, SiMysql,
  SiExpress, SiFastapi, SiStreamlit, SiTailwindcss, SiPostgresql,
  SiSupabase, SiRedis, SiTypescript, SiSqlite, SiExpo, SiGoogle
} from 'react-icons/si';

// Counts are based on the technologies explicitly listed in the 10 project records.
// Clicking a tile filters the Work section to projects tagged with that technology.
const projectLinkedTechs = {
  React: 1, 'React Native': 1, Expo: 1, 'Next.js': 0, HTML5: 6, CSS3: 6,
  JavaScript: 7, TypeScript: 0, 'Tailwind CSS': 0, 'Node.js': 2, Express: 2,
  Python: 5, Django: 2, FastAPI: 1, MySQL: 2, PostgreSQL: 1, SQLite: 2,
  Supabase: 1, Redis: 0, 'REST APIs': 1, C: 0, 'C++': 1,
  spaCy: 0, NLTK: 0, 'scikit-learn': 0, 'Gemini API': 2, RAG: 0,
  LangChain: 0, LangGraph: 0, 'LLM Evaluation': 0, Streamlit: 1,
  'Power BI': 0, Git: 0, GitHub: 0, 'CI/CD': 0, 'VS Code': 0,
  FFmpeg: 1, 'Socket.io': 1, 'Google Apps Script': 0,
};

const groups = [
  {
    code: '01', title: 'Frontend & Mobile', subtitle: 'Interfaces, responsive experiences and client applications',
    icon: <FaReact />, skills: [
      ['React', <FaReact />], ['React Native', <FaMobileAlt />], ['Expo', <SiExpo />],
      ['Next.js', <SiNextdotjs />], ['HTML5', <FaHtml5 />], ['CSS3', <FaCss3Alt />],
      ['JavaScript', <FaJsSquare />], ['TypeScript', <SiTypescript />], ['Tailwind CSS', <SiTailwindcss />],
    ],
  },
  {
    code: '02', title: 'Backend & Databases', subtitle: 'Application logic, APIs, persistence and infrastructure',
    icon: <FaDatabase />, skills: [
      ['Node.js', <FaNodeJs />], ['Express', <SiExpress />], ['Python', <FaPython />],
      ['Django', <SiDjango />], ['FastAPI', <SiFastapi />], ['MySQL', <SiMysql />],
      ['PostgreSQL', <SiPostgresql />], ['SQLite', <SiSqlite />], ['Supabase', <SiSupabase />],
      ['Redis', <SiRedis />], ['REST APIs', <FaNetworkWired />], ['Socket.io', <FaNetworkWired />],
    ],
  },
  {
    code: '03', title: 'Languages', subtitle: 'Programming foundations for product and systems development',
    icon: <FaCode />, skills: [
      ['C', <FaCode />], ['C++', <SiCplusplus />], ['Python', <FaPython />], ['JavaScript', <FaJsSquare />],
    ],
  },
  {
    code: '04', title: 'AI, Data & Developer Tools', subtitle: 'LLM workflows, language technology, analytics and shipping',
    icon: <FaBrain />, skills: [
      ['Gemini API', <FaRobot />], ['RAG', <FaBrain />], ['LangChain', <FaProjectDiagram />],
      ['LangGraph', <FaProjectDiagram />], ['LLM Evaluation', <FaBrain />], ['spaCy', <FaBrain />],
      ['NLTK', <FaBrain />], ['scikit-learn', <SiScikitlearn />], ['Streamlit', <SiStreamlit />],
      ['Power BI', <FaChartLine />], ['FFmpeg', <FaFilm />], ['Git', <FaGitAlt />],
      ['GitHub', <SiGithub />], ['CI/CD', <FaNetworkWired />], ['VS Code', <FaTerminal />],
      ['Google Apps Script', <SiGoogle />],
    ],
  },
];

const filters = ['All', ...groups.map((group) => group.title)];

export default function Skills({ onSelectTech }) {
  const reduceMotion = useReducedMotion();
  const [activeGroup, setActiveGroup] = useState('All');
  const [activeTech, setActiveTech] = useState(null);
  const visibleGroups = useMemo(
    () => activeGroup === 'All' ? groups : groups.filter((group) => group.title === activeGroup),
    [activeGroup]
  );

  const selectTech = (name, count) => {
    if (!count) return;
    setActiveTech(name);
    onSelectTech?.(name);
  };

  return (
    <section className="skills skills-v2 skills-icon-board" id="skills">
      <div className="skills-shell">
        <div className="skills-heading">
          <div className="skills-heading-copy">
            <span className="skills-kicker">THE TOOLKIT / WHAT I BUILD WITH</span>
            <h2 className="skills-title">My tech <em>stack.</em></h2>
            <p>An interactive map of the tools behind my work. Pick a technology to see the projects where it appears.</p>
          </div>
          <div className="skills-filter-bar" role="tablist" aria-label="Filter tech stack by category">
            {filters.map((filter) => {
              const count = filter === 'All'
                ? groups.reduce((sum, group) => sum + group.skills.length, 0)
                : groups.find((group) => group.title === filter)?.skills.length || 0;
              return (
                <button key={filter} type="button" role="tab" aria-selected={activeGroup === filter}
                  className={`skills-filter-btn ${activeGroup === filter ? 'active' : ''}`}
                  onClick={() => setActiveGroup(filter)}>
                  <span>{filter}</span><small>{String(count).padStart(2, '0')}</small>
                </button>
              );
            })}
          </div>
        </div>

        <div className="skills-board skills-icon-grid">
          <AnimatePresence mode="popLayout">
            {visibleGroups.map((group, groupIndex) => (
              <motion.article layout={!reduceMotion} className="skills-card skills-icon-card" key={group.title}
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: reduceMotion ? 0 : 0.28, delay: reduceMotion ? 0 : groupIndex * 0.045 }}>
                <div className="skills-card-meta">
                  <div className="skills-card-top">
                    <span className="skills-row-code">{group.code}</span>
                    <span className="skills-row-icon">{group.icon}</span>
                    <span className="skills-row-count">{String(group.skills.length).padStart(2, '0')}</span>
                  </div>
                  <h3>{group.title}</h3><p>{group.subtitle}</p>
                </div>
                <div className="skills-icon-tiles">
                  {group.skills.map(([name, icon], index) => {
                    const count = projectLinkedTechs[name] || 0;
                    const linked = count > 0;
                    const selected = activeTech === name;
                    return (
                      <motion.button key={name} type="button"
                        className={`skills-icon-tile ${linked ? 'is-linked' : 'is-unlinked'} ${selected ? 'is-selected' : ''}`}
                        onClick={() => selectTech(name, count)}
                        disabled={!linked}
                        title={linked ? `Show ${count} project${count === 1 ? '' : 's'} using ${name}` : `${name}: no matching project currently tagged`}
                        aria-label={linked ? `Show ${count} projects using ${name}` : `${name}, no linked projects`}
                        whileHover={reduceMotion || !linked ? undefined : { y: -4, scale: 1.025 }}
                        whileTap={reduceMotion || !linked ? undefined : { scale: .97 }}
                        transition={{ type: 'spring', stiffness: 360, damping: 22 }}>
                        <span className="skills-icon-tile-symbol" aria-hidden="true">{icon}</span>
                        <span className="skills-icon-tile-name">{name}</span>
                        <span className="skills-icon-tile-count">{linked ? String(count).padStart(2, '0') : '—'}</span>
                        {linked && <span className="skills-icon-tile-pulse" aria-hidden="true" />}
                      </motion.button>
                    );
                  })}
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
        <div className="skills-bottom-note">
          <span><i className="skills-live-dot" /> LIVE PROJECT LINKS</span>
          <span className="skills-bottom-hint">SELECT AN ICON TO FILTER THE WORK SECTION</span>
        </div>
      </div>
    </section>
  );
}
