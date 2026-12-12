import React from 'react';
import { motion } from 'framer-motion';
import {
 FaReact, FaHtml5, FaCss3Alt, FaJsSquare, FaNodeJs, FaPython,
 FaBrain, FaRobot, FaGitAlt, FaTerminal, FaNetworkWired, FaChartLine, FaCode, FaDatabase, FaProjectDiagram
} from 'react-icons/fa';
import {
 SiNextdotjs, SiDjango, SiCplusplus, SiScikitlearn, SiGithub, SiMysql,
 SiExpress, SiFastapi, SiStreamlit, SiTailwindcss
} from 'react-icons/si';

const groups = [
 { title:'Frontend', code:'01',note:'Interfaces & experience',skills:[['React',<FaReact/>],['Next.js',<SiNextdotjs/>],['HTML5',<FaHtml5/>],['CSS3',<FaCss3Alt/>],['JavaScript',<FaJsSquare/>],['Tailwind CSS',<SiTailwindcss/>]]},
 { title:'Backend', code:'02',note:'Services & data',skills:[['Node.js',<FaNodeJs/>],['Express',<SiExpress/>],['Python',<FaPython/>],['Django',<SiDjango/>],['FastAPI',<SiFastapi/>],['MySQL',<SiMysql/>],['PostgreSQL',<FaDatabase/>],['Supabase',<FaDatabase/>],['Redis',<FaDatabase/>],['REST APIs',<FaNetworkWired/>]]},
 { title:'Programming Languages', code:'03',note:'Core foundations',skills:[['C',<FaCode/>],['C++',<SiCplusplus/>],['Python',<FaPython/>],['JavaScript',<FaJsSquare/>]]},
 { title:'AI, Data & Tools', code:'04',note:'Intelligence & workflow',skills:[['spaCy',<FaBrain/>],['NLTK',<FaBrain/>],['scikit-learn',<SiScikitlearn/>],['Gemini API',<FaRobot/>],['RAG',<FaBrain/>],['LangChain',<FaProjectDiagram/>],['LangGraph',<FaProjectDiagram/>],['LLM Evaluation',<FaBrain/>],['Streamlit',<SiStreamlit/>],['Power BI',<FaChartLine/>],['Git',<FaGitAlt/>],['GitHub',<SiGithub/>],['CI/CD',<FaNetworkWired/>],['VS Code',<FaTerminal/>],['FFmpeg',<FaCode/>]]}
];

export default function Skills() {
 return (
  <section className="skills skills-redesign" id="skills">
   <div className="skills-shell skills-redesign-shell">
    <div className="skills-redesign-heading">
     <div>
      <span className="skills-kicker">THE TOOLS BEHIND THE WORK <i /></span>
      <h2 className="skills-title">My tech<br/><em>stack.</em></h2>
     </div>
     <p>Technologies I use to shape ideas into interfaces, applications, and intelligent workflows.</p>
     <span className="skills-redesign-index">CAPABILITIES / 04</span>
    </div>
    <div className="skills-redesign-groups">
     {groups.map((group,index)=>(
      <motion.article className="skills-redesign-group" key={group.title} initial={{opacity:0,y:22}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:.48,delay:index*.08}}>
       <div className="skills-redesign-group-meta">
        <span className="skills-redesign-number">{group.code}</span>
        <h3>{group.title}</h3>
        <p>{group.note}</p>
       </div>
       <div className="skills-redesign-items">
        {group.skills.map(([name,icon])=>(
         <div className="skills-redesign-item" key={name}>
          <span className="skills-redesign-icon">{icon}</span><span>{name}</span>
         </div>
        ))}
       </div>
      </motion.article>
     ))}
    </div>
    <div className="skills-redesign-footer"><span>BUILT THROUGH PROJECTS, PRACTICE & CURIOSITY</span><span>TK / 2026</span></div>
   </div>
  </section>
 );
}
