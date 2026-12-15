import React, { useRef, useState } from 'react';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa6';

const experiences = [
 {
  index:'01',
  company:'QualityAI (formerly known as Qualitest Group)',
  duration:'Feb 2026 – Present',
  logo:`${process.env.PUBLIC_URL}/images/Qualityai.png`,
  clientLogo:`${process.env.PUBLIC_URL}/images/Google.png`,
  markClass:'qualitest',
  roles:[
   {
    role:'Graduate Engineer',
    duration:'Jul 2026 – Present',
    toolkit:['JavaScript','HTML / CSS','Google Apps Script','Workflow automation'],
    points:[
     'Design web trackers and workflow automation solutions using JavaScript, HTML, CSS, and Google Apps Script.',
     'Lead workflow automation and contribute to bug triage, issue analysis, and resolution.'
    ]
   },
   {
    role:'Global Scale & Language Specialist (SLS)',
    duration:'Feb 2026 – Jul 2026',
    toolkit:['AI training','LLM evaluation','Data validation','Feature testing'],
    points:[
     'Worked across technology, data, and operations, focusing on feature testing, validation, and optimisation for global products.',
     'Contributed to AI training workflows, data quality, and product support.'
    ]
   }
  ]
 },
 {
  index:'02',
  role:'Full Stack Developer Intern',
  company:'Pedestal Techno World Pvt. Ltd.',
  duration:'Jan 2025 – Jun 2025',
  logo:`${process.env.PUBLIC_URL}/images/Pedestal.png`,
  markClass:'pedestal',
  toolkit:['React','Node.js','Git','Render','Netlify'],
  points:[
   'Developed frontend and backend features for web applications using React.js and Node.js.',
   'Worked across application requirements, implementation, API integration, testing, deployment, and bug fixes.',
   'Used Git and deployment platforms including Render and Netlify to ship and maintain application features.'
  ]
 },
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
      <div className="experience-slide-brand"><div className={`experience-company-logo ${exp.markClass}`}><img className="experience-employer-logo" src={exp.logo} alt={`${exp.company} logo`} /></div><div className="experience-company-heading"><span className="experience-slide-index">EXPERIENCE / {exp.index}</span><h4>{exp.company}</h4>{exp.clientLogo&&<span className="experience-client"><img src={exp.clientLogo} alt="" />Client: Google</span>}{index===0&&<span className="experience-current-label">CURRENT</span>}</div><time>{exp.duration}</time></div>
      <div className="experience-slide-content">{exp.roles ? <div className="experience-role-timeline">{exp.roles.map((role,roleIndex)=><section className="experience-role-entry" key={role.role}><div className="experience-role-entry-heading"><div><span className="experience-role-label">ROLE / 0{roleIndex+1}</span><h5>{role.role}</h5></div><time>{role.duration}</time></div><div className="experience-slide-tags">{role.toolkit.map(tag=><span key={tag}>{tag}</span>)}</div><ul>{role.points.map(point=><li key={point}>{point}</li>)}</ul></section>)}</div> : <><div><span className="experience-role-label">ROLE</span><h5>{exp.role}</h5><div className="experience-slide-tags">{exp.toolkit.map(tag=><span key={tag}>{tag}</span>)}</div></div><ul>{exp.points.map(point=><li key={point}>{point}</li>)}</ul></>}</div>
      <span className="experience-slide-watermark">0{index+1}</span>
    </article>)}
   </div>
   <div className="experience-carousel-progress"><span style={{width:`${((active+1)/experiences.length)*100}%`}}/></div>
   <p className="experience-carousel-hint">USE THE ARROWS OR SCROLL HORIZONTALLY TO EXPLORE</p>
  </div>
 </section>;
}
