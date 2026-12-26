import React, { useEffect, useRef } from 'react';

const experiences = [
  {
    index: '01',
    company: 'QualityAI (formerly Qualitest Group)',
    duration: 'Feb 2026 – Present',
    logo: `${process.env.PUBLIC_URL}/images/Qualityai.png`,
    clientLogo: `${process.env.PUBLIC_URL}/images/Google.png`,
    markClass: 'qualitest',
    roles: [
      {
        role: 'Graduate Engineer',
        duration: 'Jul 2026 – Present',
        toolkit: ['JavaScript', 'HTML', 'CSS', 'Google Apps Script', 'Dashboard Development', 'Workflow Automation'],
        highlight: '4 dashboards built and adopted for ongoing internal company use',
        points: [
          'Designed and developed 4 operational dashboards, along with multiple custom trackers, to improve visibility into workflows and day-to-day execution.',
          'Built practical, user-friendly internal tools using JavaScript, HTML, CSS, and Google Apps Script, translating team requirements into working solutions.',
          'Delivered dashboards and trackers that are actively used within the company, helping teams centralise information and monitor work more efficiently.',
          'Collaborate with stakeholders to understand process gaps, refine requirements, and improve existing tracking and reporting workflows.'
        ]
      },
      {
        role: 'Global Scale & Language Specialist (SLS)',
        duration: 'Feb 2026 – Jul 2026',
        toolkit: ['AI Training', 'LLM Evaluation', 'Data Validation', 'Feature Testing', 'Quality Analysis'],
        points: [
          'Worked on global-scale product workflows across AI, data, and operations, with a focus on feature validation, quality, and optimisation.',
          'Supported AI training and evaluation workflows through multilingual data review, validation, and issue analysis.',
          'Partnered with cross-functional teams to identify quality gaps and support product improvements.'
        ]
      }
    ]
  },
  {
    index: '02',
    role: 'Full Stack Developer Intern',
    company: 'Pedestal Techno World Pvt. Ltd.',
    duration: 'Jan 2025 – Jun 2025',
    logo: `${process.env.PUBLIC_URL}/images/Pedestal.png`,
    markClass: 'pedestal',
    toolkit: ['React', 'Node.js', 'Git', 'Render', 'Netlify'],
    points: [
      'Developed frontend and backend features for web applications using React.js and Node.js.',
      'Worked across requirements, implementation, API integration, testing, deployment, and bug fixes.',
      'Used Git and deployment platforms including Render and Netlify to ship and maintain application features.'
    ]
  }
];

export default function Experience() {
  const listRef = useRef(null);

  // The line beside the roles fills as you read down it.
  useEffect(() => {
    const list = listRef.current;
    if (!list) return undefined;
    const update = () => {
      const box = list.getBoundingClientRect();
      const read = (window.innerHeight * 0.65 - box.top) / (box.height || 1);
      list.style.setProperty('--read', Math.max(0, Math.min(1, read)).toFixed(3));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <section className="x x-experience" id="experience">
      <div className="x-wrap">
        <h2 className="x-title">Experience</h2>
        <p className="x-text">Building useful products, improving workflows, and turning real operational needs into tools teams can rely on.</p>

        <div className="xe" ref={listRef}>
          {experiences.map((exp) => (
            <article className="xe-job" key={exp.index}>
              <header className="xe-company">
                <span className="xe-logo"><img src={exp.logo} alt="" /></span>
                <div>
                  <h3>{exp.company}</h3>
                  <p>{exp.duration}</p>
                </div>
                {exp.clientLogo && <p className="xe-client"><img src={exp.clientLogo} alt="" />Client: Google</p>}
              </header>

              {(exp.roles || [exp]).map((role) => (
                <section className={`xe-role ${role.duration.includes('Present') ? 'is-current' : ''}`} key={role.role}>
                  <p className="xe-date">{role.duration}</p>
                  <div className="xe-card">
                    <h4>{role.role}</h4>
                    {role.highlight && <p className="xe-impact">{role.highlight}</p>}
                    <ul>{role.points.map((point) => <li key={point}>{point}</li>)}</ul>
                    <div className="x-tags">{role.toolkit.map((tag) => <span key={tag}>{tag}</span>)}</div>
                  </div>
                </section>
              ))}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
