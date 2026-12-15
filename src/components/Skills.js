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
  React: 1, HTML5: 4, CSS3: 4, JavaScript: 5, 'Node.js': 2, Express: 2, 'C++': 1,
  Python: 6, Django: 2, FastAPI: 1, MySQL: 3, 'REST APIs': 1, 'Gemini API': 1, FFmpeg: 1,
};

const groups = [
  { code:'01', title:'Frontend', subtitle:'Interfaces, design systems & interactive UI', icon:<FaReact/>, skills:[
    ['React',<FaReact/>],['Next.js',<SiNextdotjs/>],['HTML5',<FaHtml5/>],['CSS3',<FaCss3Alt/>],['JavaScript',<FaJsSquare/>],['Tailwind CSS',<SiTailwindcss/>],
  ]},
  { code:'02', title:'Backend', subtitle:'APIs, application servers & data storage', icon:<FaDatabase/>, skills:[
    ['Node.js',<FaNodeJs/>],['Express',<SiExpress/>],['Python',<FaPython/>],['Django',<SiDjango/>],['FastAPI',<SiFastapi/>],['MySQL',<SiMysql/>],['PostgreSQL',<FaDatabase/>],['Supabase',<FaDatabase/>],['Redis',<FaDatabase/>],['REST APIs',<FaNetworkWired/>],
  ]},
  { code:'03', title:'Programming Languages', subtitle:'Core languages across systems & web', icon:<FaCode/>, skills:[
    ['C',<FaCode/>],['C++',<SiCplusplus/>],['Python',<FaPython/>],['JavaScript',<FaJsSquare/>],
  ]},
  { code:'04', title:'AI, Data & Tools', subtitle:'NLP, LLM workflows, analytics & dev tooling', icon:<FaBrain/>, skills:[
    ['spaCy',<FaBrain/>],['NLTK',<FaBrain/>],['scikit-learn',<SiScikitlearn/>],['Gemini API',<FaRobot/>],['RAG',<FaBrain/>],['LangChain',<FaProjectDiagram/>],['LangGraph',<FaProjectDiagram/>],['LLM Evaluation',<FaBrain/>],['Streamlit',<SiStreamlit/>],['Power BI',<FaChartLine/>],['Git',<FaGitAlt/>],['GitHub',<SiGithub/>],['CI/CD',<FaNetworkWired/>],['VS Code',<FaTerminal/>],['FFmpeg',<FaCode/>],
  ]},
];

const filters = ['All', ...groups.map((group) => group.title)];

export default function Skills({ onSelectTech }) {
  const reduceMotion = useReducedMotion();
  const [activeGroup, setActiveGroup] = useState('All');
  const visibleGroups = useMemo(
    () => (activeGroup === 'All' ? groups : groups.filter((group) => group.title === activeGroup)),
    [activeGroup]
  );

  return (
    <section className="skills skills-v2" id="skills">
      <div className="skills-shell">
        <div className="skills-heading">
          <div className="skills-heading-copy">
            <span className="skills-kicker">THE TOOLKIT / WHAT I BUILD WITH</span>
            <h2 className="skills-title">My tech <em>stack.</em></h2>
            <p>From interface engineering to AI workflows, these are the tools I use to turn concepts into working products.</p>
          </div>
          <div className="skills-filter-bar" role="tablist" aria-label="Filter tech stack by category">
            {filters.map((filter) => {
              const count = filter === 'All'
                ? groups.reduce((sum, group) => sum + group.skills.length, 0)
                : groups.find((group) => group.title === filter)?.skills.length || 0;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={activeGroup === filter}
                  className={`skills-filter-btn ${activeGroup === filter ? 'active' : ''}`}
                  onClick={() => setActiveGroup(filter)}
                >
                  <span>{filter}</span>
                  <small>{String(count).padStart(2, '0')}</small>
                </button>
              );
            })}
          </div>
        </div>

        <div className={`skills-board ${activeGroup === 'All' ? 'is-all' : 'is-filtered'}`}>
          <AnimatePresence mode="popLayout">
            {visibleGroups.map((group) => (
              <motion.article
                layout={!reduceMotion}
                className="skills-card"
                key={group.title}
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: reduceMotion ? 0 : 0.26 }}
              >
                <div className="skills-card-meta">
                  <div className="skills-card-top">
                    <span className="skills-row-code">{group.code}</span>
                    <span className="skills-row-icon" aria-hidden="true">{group.icon}</span>
                    <span className="skills-row-count">{String(group.skills.length).padStart(2, '0')}</span>
                  </div>
                  <h3>{group.title}</h3>
                  <p>{group.subtitle}</p>
                </div>
                <div className="skills-chip-list">
                  {group.skills.map(([name, icon]) => {
                    const projectCount = projectLinkedTechs[name];
                    return projectCount ? (
                      <button
                        type="button"
                        className="skills-chip is-linked"
                        key={name}
                        onClick={() => onSelectTech?.(name)}
                        title={`View ${projectCount} project${projectCount === 1 ? '' : 's'} using ${name}`}
                        aria-label={`View ${projectCount} project${projectCount === 1 ? '' : 's'} using ${name}`}
                      >
                        <span className="skills-chip-icon" aria-hidden="true">{icon}</span>
                        <span className="skills-chip-name">{name}</span>
                        <span className="skills-chip-count">{projectCount}</span>
                      </button>
                    ) : (
                      <div className="skills-chip" key={name}>
                        <span className="skills-chip-icon" aria-hidden="true">{icon}</span>
                        <span className="skills-chip-name">{name}</span>
                      </div>
                    );
                  })}
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
        <div className="skills-bottom-note">
          <span>A PRACTICAL TOOLKIT FOR BUILDING AND SHIPPING</span>
          <span className="skills-bottom-hint">NUMBERS ON CHIPS LINK TO PROJECTS</span>
        </div>
      </div>
    </section>
  );
}
