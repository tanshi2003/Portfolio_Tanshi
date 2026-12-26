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
        toolkit: ['JavaScript', 'HTML', 'CSS', 'Google Apps Script', 'Dashboard Development', 'Process Automation'],
        highlight: 'Built 4 dashboards and multiple trackers now used internally across the company',
        points: [
          'Owned the development of four operational dashboards and multiple trackers, taking them from team requirements to tools adopted for ongoing internal use.',
          'Translated operational processes into clear dashboards and structured tracking workflows, making information easier for teams to access and monitor.',
          'Developed and refined internal tools with JavaScript, HTML, CSS, and Google Apps Script, incorporating stakeholder feedback and evolving requirements.',
          'Worked with teams to identify reporting gaps, improve data visibility, and make day-to-day processes easier to manage.'
        ]
      },
      {
        role: 'Global Scale & Language Specialist (SLS)',
        duration: 'Feb 2026 – Jul 2026',
        toolkit: ['AI Training', 'LLM Evaluation', 'Multilingual Data', 'Feature Validation', 'Quality Analysis'],
        points: [
          'Contributed to global-scale AI product workflows, focusing on multilingual data quality, feature validation, and evaluation.',
          'Reviewed and validated data used in AI training workflows, identifying inconsistencies and quality issues.',
          'Analysed product behaviour and workflow issues to support accurate evaluations and improve overall output quality.'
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
    highlight: 'Project Team Lead for TeleCRM, a role-based lead management system',
    toolkit: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'REST APIs', 'JWT', 'Team Leadership'],
    points: [
      'Led the TeleCRM project team, planning development work, delegating tasks, tracking deadlines, and coordinating delivery.',
      'Helped build the CRM from the ground up, developing frontend functionality in React.js and backend services with Node.js and Express.js.',
      'Implemented and integrated application features for lead handling, user management, lead assignment, and campaign operations.',
      'Worked with MySQL for data storage and integration, and contributed to REST APIs and authentication workflows.',
      'Collaborated with the team to troubleshoot issues, review implementation progress, and deliver working features for a live project.'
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
                    {(role.highlight || exp.highlight) && <p className="xe-impact">{role.highlight || exp.highlight}</p>}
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
