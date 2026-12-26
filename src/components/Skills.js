import React, { useState } from 'react';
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
import { projects, projectMatchesTech } from './Projects';
import useMedia from './useMedia';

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
  name, icon, group:group.title, count:projects.filter((project)=>projectMatchesTech(project,name)).length,
})));
// Python and JavaScript sit in two groups, so count names once.
export const skillCount = new Set(flatSkills.map((item)=>item.name)).size;

// The small copies of the screenshots are enough at this size.
const thumb = (project) => project.image.replace('/images/', '/images/web/').replace(/\.\w+$/, '.webp');

const linkedNames = [...new Set(flatSkills.filter((item) => item.count > 0).map((item) => item.name))];

export default function Skills({ onSelectTech }) {
  const [tab, setTab] = useState(0);
  const [hovered, setHovered] = useState(null);
  const isNarrow = useMedia('(max-width: 700px)');
  const linkedSkills = linkedNames.length;
  const group = groups[tab];
  const rows = group.skills
    .map(([name, icon]) => ({ name, icon, used: projects.filter((project) => projectMatchesTech(project, name)) }));
  const used = rows.filter((row) => row.used.length > 0).sort((a, b) => b.used.length - a.used.length);
  const unused = rows.filter((row) => row.used.length === 0);
  const focus = used.find((row) => row.name === hovered) || used[0];

  const onKeyDown = (event) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (tab + step + groups.length) % groups.length;
    setTab(next);
    document.getElementById(`stack-tab-${groups[next].code}`)?.focus();
  };

  return (
    <section className="x x-skills" id="skills">
      <div className="x-wrap">
        <h2 className="x-title">The stack behind the work</h2>
        <p className="x-text">{skillCount} technologies, {linkedSkills} of them used in the projects here. {isNarrow ? 'Tap one to see the projects built with it.' : 'Each lit square is a project built with that technology. Select a row to filter the work below.'}</p>

        <div className="xm">
          <div className="xm-tabs" role="tablist" aria-label="Technology groups" onKeyDown={onKeyDown}>
            {groups.map((item, index) => (
              <button key={item.code} id={`stack-tab-${item.code}`} type="button" role="tab" aria-selected={index === tab}
                aria-controls="stack-panel" tabIndex={index === tab ? 0 : -1} onClick={() => { setTab(index); setHovered(null); }}>
                {item.title}
              </button>
            ))}
          </div>

          <div id="stack-panel" role="tabpanel" aria-labelledby={`stack-tab-${group.code}`}>
            {!isNarrow && <div className="xm-row xm-head" aria-hidden="true">
              <span />
              <span className="xm-cells">
                {projects.map((project) => (
                  <img key={project.title} src={thumb(project)} alt="" title={project.title} loading="lazy" className={focus?.used.includes(project) ? 'is-on' : ''} />
                ))}
              </span>
              <span />
            </div>}
            {used.map((row) => (
              <button type="button" key={row.name} className={`xm-row ${focus?.name === row.name ? 'is-active' : ''}`}
                onMouseEnter={() => setHovered(row.name)} onFocus={() => setHovered(row.name)}
                onClick={() => { setHovered(row.name); onSelectTech?.(row.name); }}
                aria-label={`Show projects using ${row.name}: ${row.used.map((project) => project.title).join(', ')}`}>
                <span className="xm-name">{row.icon}{row.name}</span>
                {isNarrow ? (
                  <span className="xm-shots">{row.used.slice(0, 4).map((project) => <img key={project.title} src={thumb(project)} alt="" loading="lazy" />)}</span>
                ) : <span className="xm-cells">
                  {projects.map((project) => <i key={project.title} title={project.title} className={row.used.includes(project) ? 'is-on' : ''} />)}
                </span>}
                <span className="xm-count">{row.used.length}</span>
              </button>
            ))}
          </div>

          {!isNarrow && focus && <p className="xm-note" aria-live="polite"><b>{focus.name}</b> in {focus.used.map((project) => project.title).join(', ')}</p>}
          {unused.length > 0 && <p className="xm-note">Also in my toolkit: {unused.map((row) => row.name).join(', ')}</p>}
        </div>
      </div>
    </section>
  );
}
