import React, { useRef, useState } from 'react';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa6';

const experiences = [
 { index:'01', role:'Global Scale & Language Specialist (SLS)', company:'Qualitest Group', client:'Google project', duration:'Feb 2026 – Feb 2027', logo:`${process.env.PUBLIC_URL}/images/Qualityai.png`, clientLogo:`${process.env.PUBLIC_URL}/images/Google.png`, markClass:'qualitest', toolkit:['JavaScript','HTML / CSS','Apps Script','LLM evaluation'], points:['Work across AI, data, and product systems, supporting feature validation, testing, and quality optimisation for global-scale applications.','Contribute to AI training workflows, LLM evaluation, and data validation to improve the reliability and quality of model and product experiences.','Build and maintain internal web tools and workflow automations using JavaScript, HTML, CSS, Google Apps Script, and Google Workspace tools.'] },
 { index:'02', role:'Full Stack Developer Intern', company:'Pedestal Techno World Pvt. Ltd.', duration:'Jan 2025 – Jun 2025', logo:`${process.env.PUBLIC_URL}/images/Pedestal.png`, markClass:'pedestal', toolkit:['React','Node.js','Git','Render','Netlify'], points:['Developed frontend and backend features for web applications using React.js and Node.js.','Worked across application requirements, implementation, API integration, testing, deployment, and bug fixes.','Used Git and deployment platforms including Render and Netlify to ship and maintain application features.'] },
];

export default function Experience() {
 const trackRef=useRef(null);
 const [active,setActive]=useState(0);
 const scroll=(direction)=>{const el=trackRef.current;if(!el)return;const next=Math.max(0,Math.min(experiences.length-1,active+direction));setActive(next);el.scrollTo({left:el.children[next]?.offsetLeft-el.offsetLeft||0,behavior:'smooth'});};
 const onScroll=()=>{const el=trackRef.current;if(el)setActive(Math.max(0,Math.min(experiences.length-1,Math.round(el.scrollLeft/Math.max(1,el.clientWidth+18)))));};
 return <section className="experience-v2 experience-carousel" id="experience">
  <div className="about-v2-shell">
   <header className="about-v2-experience-heading">
    <div><span className="about-v2-kicker">02 / THE JOURNEY</span><h3>Experience</h3><p className="experience-v2-intro">A closer look at the teams, products, and real-world problems that have shaped my engineering journey.</p></div>
    <div className="experience-carousel-controls"><span className="experience-carousel-count"><b>0{active+1}</b> / 0{experiences.length}</span><button type="button" onClick={()=>scroll(-1)} disabled={active===0} aria-label="Previous experience"><FaArrowLeft/></button><button type="button" onClick={()=>scroll(1)} disabled={active===experiences.length-1} aria-label="Next experience"><FaArrowRight/></button></div>
   </header>
   <div className="experience-carousel-track" ref={trackRef} onScroll={onScroll} aria-label="Career experience carousel">
    {experiences.map((exp,index)=><article className="experience-slide" key={exp.index}>
      <div className="experience-slide-brand"><div className={`experience-company-logo ${exp.markClass}`}><img src={exp.logo} alt={`${exp.company} logo`} />{index===0&&<span className="experience-google-mark" title="Google project"><img src={exp.clientLogo} alt="Google logo"/><small>GOOGLE PROJECT</small></span>}</div><div className="experience-company-heading"><span className="experience-slide-index">EXPERIENCE / {exp.index}</span><h4>{exp.company}</h4>{exp.client&&<span className="experience-client">{exp.client}</span>}{index===0&&<span className="experience-current-label">CURRENT</span>}</div><time>{exp.duration}</time></div>
      <div className="experience-slide-content"><div><span className="experience-role-label">ROLE</span><h5>{exp.role}</h5><div className="experience-slide-tags">{exp.toolkit.map(tag=><span key={tag}>{tag}</span>)}</div></div><ul>{exp.points.map(point=><li key={point}>{point}</li>)}</ul></div>
      <span className="experience-slide-watermark">0{index+1}</span>
    </article>)}
   </div>
   <div className="experience-carousel-progress"><span style={{width:`${((active+1)/experiences.length)*100}%`}}/></div>
   <p className="experience-carousel-hint">USE THE ARROWS OR SCROLL HORIZONTALLY TO EXPLORE</p>
  </div>
 </section>;
}
