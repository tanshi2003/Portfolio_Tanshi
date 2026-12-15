import React, { useState } from 'react';
import { FaCode, FaDiagramProject, FaWandMagicSparkles, FaArrowUpRightFromSquare, FaChevronDown } from 'react-icons/fa6';

const services = [
 { icon:<FaCode/>, slug:'web', title:'Full-stack product development', short:'From polished interfaces to dependable APIs, I build complete web experiences that solve practical problems.', detail:'I work across frontend architecture, backend services, database integration, authentication, responsive UI, and deployment. The goal is a product that feels cohesive from the first click to the last API response.', tags:['React','Next.js','Node.js','FastAPI'] },
 { icon:<FaWandMagicSparkles/>, slug:'ai', title:'AI & intelligent workflows', short:'I bring AI capabilities into products through useful assistants, retrieval workflows, and language-model integrations.', detail:'This includes LLM-powered features, RAG patterns, prompt design, evaluation workflows, NLP, and connecting models to real application data with clear, useful user experiences.', tags:['LLMs','RAG','Gemini API','LangChain'] },
 { icon:<FaDiagramProject/>, slug:'flow', title:'Automation & product engineering', short:'I turn repetitive processes and scattered information into connected tools, dashboards, and reliable workflows.', detail:'I build internal tools, data-connected dashboards, API integrations, validation flows, and automation that reduce manual work while keeping systems observable and maintainable.', tags:['Python','Apps Script','APIs','Data workflows'] },
];

const Visual = ({type}) => {
 if(type==='web') return <div className="service-visual web-visual" aria-hidden="true"><div className="web-browser"><div className="browser-top"><i/><i/><i/><span/></div><div className="browser-body"><div className="browser-sidebar"/><div className="browser-content"><b/><b/><b/><div className="browser-blocks"><span/><span/><span/></div></div></div></div><div className="web-device"><div className="device-screen"><span/><span/><div/><b/></div></div></div>;
 if(type==='flow') return <div className="service-visual flow-visual" aria-hidden="true"><div className="flow-lines"><i/><i/><i/><i/></div><div className="flow-node node-a"><span>IN</span><b/></div><div className="flow-node node-b"><span>PROCESS</span><b/></div><div className="flow-node node-c"><span>SYNC</span><b/></div><div className="flow-node node-d"><span>DONE</span><b/></div><div className="flow-pulse"/></div>;
 return <div className="service-visual ai-visual" aria-hidden="true"><div className="ai-window"><div className="ai-window-top"><span/><span/><span/></div><div className="ai-document"><b/><b/><b/><b/><b/></div><div className="ai-scan"/></div><div className="ai-orbit orbit-one"/><div className="ai-orbit orbit-two"/><div className="ai-core"><span>AI</span></div><div className="ai-result"><span>INSIGHT</span><b/><b/><b/></div></div>;
};

export default function Services() {
 const [expanded,setExpanded] = useState([]);
 const [showAll,setShowAll] = useState(false);
 const toggle = (slug) => { setShowAll(false); setExpanded((items)=>items.includes(slug)?items.filter((x)=>x!==slug):[...items,slug]); };
 return <section className="services section-dark services-showcase" id="services">
  <div className="max-width">
   <div className="section-heading reveal">
    <div><span className="section-kicker">WHAT I CAN BUILD</span><h2 className="title">Services & <span>specialisations</span></h2></div>
    <button type="button" className="services-show-all" onClick={()=>setShowAll(!showAll)}>{showAll?'Show less':'Show more'} <span>{showAll?'−':'+'}</span></button>
   </div>
   <div className="services-showcase-grid">
    {services.map((service,index)=>{
      const open=showAll||expanded.includes(service.slug);
      return <article className={`service-showcase-card service-showcase-${service.slug} ${index===1?'is-raised':''} ${open?'is-expanded':''}`} key={service.slug} style={{'--service-index':index}}>
       <div className="service-showcase-art"><Visual type={service.slug}/><span className="service-showcase-number">0{index+1} / 03</span></div>
       <div className="service-showcase-copy">
        <div className="service-showcase-icon">{service.icon}</div>
        <h3>{service.title}</h3><p>{service.short}</p>
        {open&&<div className="service-showcase-detail"><p>{service.detail}</p><div className="service-tags">{service.tags.map(tag=><span key={tag}>{tag}</span>)}</div></div>}
        <button type="button" className="service-showcase-toggle" onClick={()=>toggle(service.slug)} aria-expanded={open}>{open?'Show less':'Explore service'} <FaArrowUpRightFromSquare/></button>
       </div>
      </article>;
    })}
   </div>
  </div>
 </section>;
}
