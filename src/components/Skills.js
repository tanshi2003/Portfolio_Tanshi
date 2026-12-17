import React, { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  FaReact, FaHtml5, FaCss3Alt, FaJsSquare, FaNodeJs, FaPython, FaBrain,
  FaRobot, FaGitAlt, FaTerminal, FaNetworkWired, FaChartLine, FaCode,
  FaProjectDiagram, FaMobileAlt, FaFilm, FaFont, FaServer
} from 'react-icons/fa';
import {
  SiNextdotjs, SiDjango, SiCplusplus, SiScikitlearn, SiGithub, SiMysql,
  SiExpress, SiFastapi, SiStreamlit, SiTailwindcss, SiPostgresql,
  SiSupabase, SiRedis, SiTypescript, SiSqlite, SiExpo, SiGoogle
} from 'react-icons/si';

// Counts are calculated against the stack tags in Projects.js (10 showcased projects).
const projectLinkedTechs = {
  React: 1, 'React Native': 1, Expo: 1, 'Next.js': 1, HTML5: 6, CSS3: 7,
  JavaScript: 7, TypeScript: 1, 'Tailwind CSS': 0, 'Node.js': 2, Express: 2,
  Python: 5, Django: 2, FastAPI: 1, MySQL: 2, PostgreSQL: 2, SQLite: 2,
  Supabase: 1, Redis: 0, 'REST APIs': 1, C: 0, 'C++': 1,
  spaCy: 0, NLTK: 0, 'scikit-learn': 0, 'Gemini API': 3, RAG: 0,
  LangChain: 0, LangGraph: 0, 'LLM Evaluation': 0, Streamlit: 1,
  'Power BI': 0, Git: 0, GitHub: 0, 'GitHub Actions': 1, 'CI/CD': 1, 'VS Code': 0, 'Google Fonts': 1, 'Lucide React': 1, Gunicorn: 1, WhiteNoise: 1,
  FFmpeg: 1, 'Socket.io': 1, 'Google Apps Script': 0,
};

const groups = [
  { code:'01', title:'Frontend & Mobile', skills:[
    ['React',<FaReact/>],['React Native',<FaMobileAlt/>],['Expo',<SiExpo/>],['Next.js',<SiNextdotjs/>],
    ['HTML5',<FaHtml5/>],['CSS3',<FaCss3Alt/>],['JavaScript',<FaJsSquare/>],['TypeScript',<SiTypescript/>],['Tailwind CSS',<SiTailwindcss/>],
  ]},
  { code:'02', title:'Backend & Databases', skills:[
    ['Node.js',<FaNodeJs/>],['Express',<SiExpress/>],['Python',<FaPython/>],['Django',<SiDjango/>],
    ['FastAPI',<SiFastapi/>],['MySQL',<SiMysql/>],['PostgreSQL',<SiPostgresql/>],['SQLite',<SiSqlite/>],
    ['Supabase',<SiSupabase/>],['Redis',<SiRedis/>],['REST APIs',<FaNetworkWired/>],['Socket.io',<FaNetworkWired/>],
  ]},
  { code:'03', title:'Languages', skills:[
    ['C',<FaCode/>],['C++',<SiCplusplus/>],['Python',<FaPython/>],['JavaScript',<FaJsSquare/>],
  ]},
  { code:'04', title:'AI, Data & Developer Tools', skills:[
    ['Gemini API',<FaRobot/>],['RAG',<FaBrain/>],['LangChain',<FaProjectDiagram/>],['LangGraph',<FaProjectDiagram/>],
    ['LLM Evaluation',<FaBrain/>],['spaCy',<FaBrain/>],['NLTK',<FaBrain/>],['scikit-learn',<SiScikitlearn/>],
    ['Streamlit',<SiStreamlit/>],['Power BI',<FaChartLine/>],['FFmpeg',<FaFilm/>],['Git',<FaGitAlt/>],
    ['GitHub',<SiGithub/>],['GitHub Actions',<FaProjectDiagram/>],['CI/CD',<FaNetworkWired/>],['VS Code',<FaTerminal/>],['Google Apps Script',<SiGoogle/>],['Google Fonts',<FaFont/>],['Lucide React',<FaCode/>],['Gunicorn',<FaServer/>],['WhiteNoise',<FaServer/>],
  ]},
];

const flatSkills = groups.flatMap((group) => group.skills.map(([name, icon]) => ({
  name, icon, group:group.title, count:projectLinkedTechs[name] || 0,
})));
const rowItems = [flatSkills.filter((_,i)=>i%3===0),flatSkills.filter((_,i)=>i%3===1),flatSkills.filter((_,i)=>i%3===2)];

function TechTile({ item, index, onSelect, reduceMotion }) {
  const linked = item.count > 0;
  const size = index % 9 === 0 ? 'is-wide' : index % 7 === 0 ? 'is-tall' : '';
  return (
    <motion.button type="button" className={`skills-mosaic-tile ${size} ${linked?'is-linked':'is-unlinked'}`}
      onClick={() => linked && onSelect(item.name)} disabled={!linked}
      aria-label={linked ? `Show ${item.count} projects using ${item.name}` : `${item.name}, no showcased project currently tagged`}
      title={linked ? `View ${item.count} matching project${item.count===1?'':'s'}` : 'No matching showcased project'}
      whileHover={reduceMotion || !linked ? undefined : { scale:1.035, zIndex:4 }}
      whileTap={reduceMotion || !linked ? undefined : { scale:.98 }}>
      <span className="skills-mosaic-tile-icon">{item.icon}</span>
      <span className="skills-mosaic-tile-name">{item.name}</span>
      <span className="skills-mosaic-tile-meta">{item.group}</span>
      <span className="skills-mosaic-tile-count">{item.count ? String(item.count).padStart(2,'0') : '—'}</span>
    </motion.button>
  );
}

export default function Skills({ onSelectTech }) {
  const reduceMotion = useReducedMotion();
  const [activeTech,setActiveTech] = useState(null);
  const totalSkills = flatSkills.length;
  const linkedSkills = useMemo(() => flatSkills.filter((item)=>item.count>0).length,[]);
  const selectTech = (name) => { setActiveTech(name); onSelectTech?.(name); };

  return (
    <section className="skills skills-v2 skills-cinematic" id="skills">
      <div className="skills-shell">
        <header className="skills-heading skills-cinematic-heading">
          <div className="skills-heading-copy">
            <span className="skills-kicker">THE TOOLKIT / WHAT I BUILD WITH</span>
            <h2 className="skills-title">A stack in <em>motion...</em></h2>
            <p>A living map of the technologies behind my work. Select any active tile to explore the projects built with it.</p>
          </div>
          <div className="skills-cinematic-stats">
            <span><b>{String(totalSkills).padStart(2,'0')}</b> TECHNOLOGIES</span>
            <span><b>{String(linkedSkills).padStart(2,'0')}</b> USED IN PROJECTS</span>
            <span><i/> INTERACTIVE CANVAS</span>
          </div>
        </header>

        <div className={`skills-mosaic-window ${reduceMotion?'is-static':''}`} aria-label="Animated technology collage">
          <div className="skills-mosaic-camera">
            {rowItems.map((row,rowIndex)=>(
              <div className={`skills-mosaic-row row-${rowIndex+1}`} key={rowIndex}>
                <div className="skills-mosaic-track">
                  {[...row,...row].map((item,index)=>(
                    <TechTile key={`${rowIndex}-${index}-${item.name}`} item={item} index={index} onSelect={selectTech} reduceMotion={reduceMotion}/>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="skills-mosaic-vignette" aria-hidden="true"/>
          <div className="skills-mosaic-label"><span>FIELD NOTES / 2026</span><span>SCROLLING KNOWLEDGE SYSTEM</span></div>
        </div>

        <div className="skills-cinematic-footer">
          <span><i className="skills-live-dot"/> {activeTech ? `FILTERING WORK BY ${activeTech.toUpperCase()}` : 'SELECT A TECHNOLOGY TO EXPLORE ITS PROJECTS'}</span>
          {activeTech && <button type="button" onClick={()=>{setActiveTech(null);onSelectTech?.(null);}}>CLEAR FILTER ×</button>}
        </div>
      </div>
    </section>
  );
}
