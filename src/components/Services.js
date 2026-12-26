import React, { useEffect, useState } from 'react';
import useMedia from './useMedia';

const services = [
 { slug:'web', shot:'work-7.png', seenIn:'Sunset Point Hotel', title:'Full-stack product development', short:'From polished interfaces to dependable APIs, I build complete web experiences that solve practical problems.', detail:'I work across frontend architecture, backend services, database integration, authentication, responsive UI, and deployment. The goal is a product that feels cohesive from the first click to the last API response.', tags:['React','Next.js','Node.js','FastAPI'], flow:['Interface','API','Database','Deploy'] },
 { slug:'ai', shot:'rw.png', seenIn:'Saffron & Stone', title:'AI & intelligent workflows', short:'I bring AI capabilities into products through useful assistants, retrieval workflows, and language-model integrations.', detail:'This includes LLM-powered features, RAG patterns, prompt design, evaluation workflows, NLP, and connecting models to real application data with clear, useful user experiences.', tags:['LLMs','RAG','Gemini API','LangChain'], flow:['Question','Retrieval','Model','Answer'] },
 { slug:'flow', shot:'work-9.png', seenIn:'TeleCRM', title:'Automation & product engineering', short:'I turn repetitive processes and scattered information into connected tools, dashboards, and reliable workflows.', detail:'I build internal tools, data-connected dashboards, API integrations, validation flows, and automation that reduce manual work while keeping systems observable and maintainable.', tags:['Python','Apps Script','APIs','Data workflows'], flow:['Input','Validation','Script','Dashboard'] },
];

const Visual = ({type}) => {
 if(type==='web') return <div className="service-visual web-visual" aria-hidden="true"><div className="web-browser"><div className="browser-top"><i/><i/><i/><span/></div><div className="browser-body"><div className="browser-sidebar"/><div className="browser-content"><b/><b/><b/><div className="browser-blocks"><span/><span/><span/></div></div></div></div><div className="web-device"><div className="device-screen"><span/><span/><div/><b/></div></div></div>;
 if(type==='flow') return <div className="service-visual flow-visual" aria-hidden="true"><div className="flow-lines"><i/><i/><i/><i/></div><div className="flow-node node-a"><span>IN</span><b/></div><div className="flow-node node-b"><span>PROCESS</span><b/></div><div className="flow-node node-c"><span>SYNC</span><b/></div><div className="flow-node node-d"><span>DONE</span><b/></div><div className="flow-pulse"/></div>;
 return <div className="service-visual ai-visual" aria-hidden="true"><div className="ai-window"><div className="ai-window-top"><span/><span/><span/></div><div className="ai-document"><b/><b/><b/><b/><b/></div><div className="ai-scan"/></div><div className="ai-orbit orbit-one"/><div className="ai-orbit orbit-two"/><div className="ai-core"><span>AI</span></div><div className="ai-result"><span>INSIGHT</span><b/><b/><b/></div></div>;
};

export default function Services() {
  const [active, setActive] = useState(0);
  // On small screens every service can be closed (-1).
  const service = services[active] || services[0];
  const [touched, setTouched] = useState(false);
  const isNarrow = useMedia('(max-width: 900px)');

  // Steps through the three services until the visitor picks one.
  useEffect(() => {
    if (touched || isNarrow || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = setInterval(() => setActive((current) => (current + 1) % services.length), 4800);
    return () => clearInterval(timer);
  }, [touched, isNarrow]);

  const onKeyDown = (event) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (services.indexOf(service) + step + services.length) % services.length;
    setActive(next);
    document.getElementById(`service-tab-${services[next].slug}`)?.focus();
  };

  // Small screens: each service opens in place, so its picture and text stay together.
  if (isNarrow) {
    return (
      <section className="x x-services" id="services">
        <div className="x-wrap">
          <h2 className="x-title">Services &amp; specialisations</h2>
          <div className="xa">
            {services.map((item, index) => {
              const isOpen = index === active;
              return (
                <div className={`xa-item ${isOpen ? 'is-open' : ''}`} key={item.slug}>
                  <h3>
                    <button type="button" id={`service-tab-${item.slug}`} aria-expanded={isOpen} aria-controls={`service-body-${item.slug}`} onClick={() => setActive(isOpen ? -1 : index)}>
                      {item.title}<i aria-hidden="true" />
                    </button>
                  </h3>
                  <div id={`service-body-${item.slug}`} hidden={!isOpen}>
                    <div className={`x-service-art service-showcase-${item.slug}`}><Visual type={item.slug} /></div>
                    <p className="xa-lead">{item.short}</p>
                    <p>{item.detail}</p>
                    <div className="x-tags">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="x x-services" id="services">
      <div className="x-wrap">
        <h2 className="x-title">Services &amp; specialisations</h2>
        <div className="x-services-grid" onPointerEnter={() => setTouched(true)} onFocus={() => setTouched(true)}>
          <div>
          <div className="x-service-list" role="tablist" aria-label="Services" aria-orientation="vertical" onKeyDown={onKeyDown}>
            {services.map((item, index) => (
              <button key={item.slug} id={`service-tab-${item.slug}`} type="button" role="tab" aria-selected={item === service}
                aria-controls="service-panel" tabIndex={item === service ? 0 : -1}
                onClick={() => setActive(index)} onMouseEnter={() => setActive(index)}>
                <strong>{item.title}</strong>
                <span>{item.short}</span>
              </button>
            ))}
          </div>
          <div className={`x-service-art service-showcase-${service.slug}`} key={`art-${service.slug}`} role="presentation"><Visual type={service.slug} /></div>
          </div>

          <div className="x-service-panel" id="service-panel" role="tabpanel" aria-labelledby={`service-tab-${service.slug}`}>
            <ol className="x-flow" key={`flow-${service.slug}`} aria-label={`How it fits together: ${service.flow.join(', then ')}`}>
              {service.flow.map((step, index) => <li key={step} style={{ '--i': index }}>{step}</li>)}
            </ol>
            <figure className="x-tilt" key={service.slug}>
              <img src={`${process.env.PUBLIC_URL}/images/${service.shot}`} alt={`${service.seenIn} preview`} loading="lazy" />
              <figcaption>From my project {service.seenIn}</figcaption>
            </figure>
            <p>{service.detail}</p>
            <div className="x-tags">{service.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
