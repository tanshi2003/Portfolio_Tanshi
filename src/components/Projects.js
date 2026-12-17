import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faExternalLinkAlt } from '@fortawesome/free-solid-svg-icons';
import { faGithub } from '@fortawesome/free-brands-svg-icons';

const filters = ['All', 'Frontend', 'Backend', 'Full Stack', 'AI'];

const projects = [
  {
    number: '01',
    category: 'Full Stack',
    title: 'Saffron & Stone',
    short: 'A full-stack restaurant ordering experience with customer accounts and an AI agent that can build the shopping bag.',
    description: 'A responsive multi-cuisine restaurant platform with menu discovery, customer accounts, order history, and an agentic AI food guide.',
    image: `${process.env.PUBLIC_URL}/images/rw.png`,
    stack: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'Supabase Edge Functions',
      'Supabase Auth',
      'PostgreSQL',
      'React Native',
      'Expo',
      'Gemini API',
      'GitHub Pages',
    ],
    github: 'https://github.com/tanshi2003/Restaurant-website',
    demo: 'https://tanshi2003.github.io/Restaurant-website/',
    overview: 'A multi-cuisine restaurant platform with searchable menus, dietary filters, customer accounts, and order history. Olive, its Gemini-powered AI guide, recommends dishes and helps manage the cart.',
    contribution: 'Built the responsive website and Expo / React Native app, integrating Supabase Auth, PostgreSQL, and Edge Functions. Added menu search, dietary filters, validated cart actions, and Olive’s Gemini-powered food guidance. Payment is a visual selector only, with no live gateway connected.',
  },
  {
    number: '02',
    category: 'AI',
    title: 'FrameCheck',
    short: 'Video QA that detects text, spelling, and grammar issues with timestamps.',
    description: 'A video review tool that checks text in extracted frames.',
    image: `${process.env.PUBLIC_URL}/images/framecheck.png`,
    stack: ['Python', 'FastAPI', 'FFmpeg', 'Tesseract OCR'],
    github: 'https://github.com/tanshi2003/Frame-check/',
    demo: 'https://tanshi2003.github.io/Frame-check/',
    overview: 'FrameCheck helps designers spot spelling and grammar issues in video text, with timestamps to find each issue quickly.',
    contribution: 'Built the FastAPI backend and integrated FFmpeg to extract video frames for timestamped text review.',
  },
  {
    number: '03',
    category: 'AI',
    title: 'Email AI Agent',
    short: 'An AI-powered assistant for understanding inbox content and planning email actions.',
    description: 'A Python-based agent for analysing email content and supporting inbox workflows.',
    image: `${process.env.PUBLIC_URL}/images/work-11.png`,
    stack: ['Python', 'Gemini API', 'NLP', 'IMAP', 'SMTP', 'Streamlit'],
    github: 'https://github.com/tanshi2003/Email-AI-Agent.git',
    demo: 'https://tanshi2003.github.io/Email-Ai-agent/',
    overview: 'A Python email assistant that analyses inbox content and helps automate everyday email workflows.',
    contribution: 'Developed the email-processing workflow and Python logic for content analysis and response support.',
  },
  {
    number: '04',
    category: 'Full Stack',
    title: 'TeleCRM',
    short: 'A role-based CRM for managing leads, teams, and campaigns.',
    description: 'A role-based CRM for managing leads, users, and campaigns.',
    image: `${process.env.PUBLIC_URL}/images/work-9.png`,
    stack: ['React', 'Node.js', 'Express', 'MySQL', 'Socket.io'],
    github: 'https://github.com/tanshi2003/telecrm_db',
    demo: 'https://tanshi2003.github.io/telecrm_db/',
    overview: 'A role-based CRM that brings lead tracking, team coordination, and campaign management into one workspace.',
    contribution: 'Developed CRM workflows and interfaces for managing leads, users, and campaigns across role-based dashboards.',
  },
  {
    number: '05',
    category: 'Backend',
    title: 'Password Manager',
    short: 'A password vault with secure accounts, encrypted storage, and password generation.',
    description: 'A full-stack password manager with authentication and an encrypted credential vault.',
    image: `${process.env.PUBLIC_URL}/images/pw.png`,
    stack: [
      'JavaScript',
      'Node.js',
      'Express.js',
      'MySQL',
      'TiDB',
      'JWT',
      'bcrypt',
      'Web Crypto API',
    ],
    github: 'https://github.com/tanshi2003/Password_Manager',
    demo: 'https://tanshi2003.github.io/Password_Manager/',
    overview: 'A full-stack password manager with account authentication and a synced credential vault. Vault data is encrypted in the browser using AES-256-GCM and PBKDF2 before storage.',
    contribution: 'Built the Express APIs, MySQL integration, and bcrypt/JWT authentication. Added browser-side encryption, credential management, password generation, search, and encrypted backups.',
  },
  {
    number: '06',
    category: 'Full Stack',
    title: 'Lost and Found Portal',
    short: 'A campus platform for reporting and recovering lost items.',
    description: 'A Django application for reporting and searching for items on campus.',
    image: `${process.env.PUBLIC_URL}/images/work-4.png`,
    stack: ['Django', 'Python', 'SQLite', 'HTML5', 'CSS3', 'JavaScript', 'Bootstrap'],
    github: 'https://github.com/tanshi2003/Lost-and-Found-Portal',
    demo: 'https://lost-and-found-portal-b7gw.onrender.com/',
    overview: 'A campus portal where users can report lost belongings and search for items that have been found.',
    contribution: 'Built the item reporting and search flows, connecting Django backend logic with the user interface.',
  },
  {
    number: '07',
    category: 'Full Stack',
    tags: ['AI'],
    title: 'Sunset Point Hotel',
    short: 'A cinematic hotel discovery and reservation platform with customer accounts, staff operations, and a Gemini-powered travel concierge.',
    description: 'A full-stack hotel discovery, reservation, and operations platform, branded as Sunset Point Hotel with Voyage AI as its travel concierge.',
    image: `${process.env.PUBLIC_URL}/images/work-7.png`,
    stack: ['Next.js 15', 'React 19', 'TypeScript', 'CSS', 'Google Fonts', 'Lucide React', 'Python', 'Django 5.2', 'PostgreSQL', 'SQLite', 'Gemini API', 'Gunicorn', 'WhiteNoise', 'GitHub Pages', 'GitHub Actions'],
    github: 'https://github.com/tanshi2003/Hotel-Management-System',
    demo: 'https://tanshi2003.github.io/Hotel-Management-System/',
    overview: 'Sunset Point Hotel is a hotel discovery, room reservation, and hotel-operations platform. Guests can browse live room inventory, filter room types, check date availability, review rates and amenities, submit reservation requests, and look up bookings. Separate employee and administrator portals support operational dashboards, reservation status updates, room management, and nightly-rate changes. Voyage AI, powered by Gemini on the Django backend, acts as the travel concierge for room information, booking guidance, and travel suggestions. Reservation requests are not payment confirmations, and online payment processing is not implemented.',
    contribution: 'Built a statically exported Next.js 15 frontend with React 19, TypeScript, responsive CSS, Google Fonts, and Lucide React, backed by a Django 5.2 API and PostgreSQL database. Developed guest registration and sign-in, room discovery and photo galleries, date-based availability, reservation submission and lookup, customer booking history, employee operations, and a separate administrator portal. Integrated Voyage AI using Gemini server-side, with fast local responses for common booking questions and generated answers for more complex requests. Configured Gunicorn and WhiteNoise for production serving and GitHub Actions for GitHub Pages deployment, keeping database credentials and AI keys on the backend.',
  },
  {
    number: '08',
    category: 'Frontend',
    title: 'Tic Tac Toe Game',
    short: 'A browser game with AI opponents, local multiplayer, and persistent scores.',
    description: 'A responsive strategy game with AI and local multiplayer modes.',
    image: `${process.env.PUBLIC_URL}/images/ttt.png`,
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Minimax AI', 'Local Storage'],
    github: 'https://github.com/tanshi2003/Tic-tac-toe',
    demo: 'https://tanshi2003.github.io/Tic-tac-toe/',
    overview: 'A responsive browser-based Tic Tac Toe game with Easy, Smart, and Unbeatable AI difficulty levels, local multiplayer, custom player names, and a saved scoreboard. Its current live version runs game logic in JavaScript.',
    contribution: 'Implemented JavaScript game logic, Minimax-based AI, win detection, responsive controls, and persistent match scores. C++ backend migration is planned but is not yet present in the main branch.',
  },
  {
    number: '09',
    category: 'Frontend',
    title: 'Snake Game',
    short: 'A classic Snake game with adjustable speed, sound, and browser and desktop versions.',
    description: 'A browser arcade game with responsive controls and a Python desktop edition.',
    image: `${process.env.PUBLIC_URL}/images/snake.png`,
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Canvas API', 'Python', 'Pygame'],
    github: 'https://github.com/tanshi2003/Snakegame',
    demo: 'https://tanshi2003.github.io/Snakegame/',
    overview: 'A modern browser version of Snake alongside the original Python/Pygame edition, with mobile controls, adjustable speed, sound, and saved high scores.',
    contribution: 'Built movement, food generation, collision detection, scoring, difficulty controls, sound effects, and responsive mobile controls.',
  },
  {
    number: '10',
    category: 'Frontend',
    title: 'Rock Paper Scissors',
    short: 'A browser game with solo AI play, local multiplayer, and score tracking.',
    description: 'A responsive game with computer and same-device multiplayer modes.',
    image: `${process.env.PUBLIC_URL}/images/rps.png`,
    stack: ['HTML5', 'CSS3', 'JavaScript', 'C++17', 'Crow', 'CMake', 'REST API'],
    github: 'https://github.com/tanshi2003/Rock-Paper-Scisssors',
    demo: 'https://tanshi2003.github.io/Rock-Paper-Scisssors/',
    overview: 'A browser-based game with computer and local two-player modes, custom names, round results, score tracking, and a separate C++17/Crow REST API foundation. The live browser game is not yet connected to that API.',
    contribution: 'Built the browser game experience, multiplayer turns, winner detection, scoring, sound and keyboard controls. Added the C++17/Crow API foundation for server-side computer moves; frontend integration remains a follow-up.',
  },
];

const techAliases = {
  'c++': ['c++', 'c++17'],
  'c++17': ['c++17'],
  express: ['express', 'express.js'],
  'rest apis': ['rest api', 'rest apis'],
  'gemini api': ['gemini api'],
  'react native': ['react native'],
  supabase: ['supabase auth', 'supabase edge functions'],
};

const projectMatchesTech = (project, techName) => {
  const normalized = techName.trim().toLowerCase();
  const targets = techAliases[normalized] || [normalized];
  return project.stack.some((item) => targets.includes(item.trim().toLowerCase()));
};

const Projects = ({ selectedTech = null, onClearTech }) => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [projectDirection, setProjectDirection] = useState(1);
  const touchStartRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const activeTech = selectedTech?.tech || null;
  const featured = projects.find((project) => project.title === 'Saffron & Stone');
  const otherProjects = projects.filter((project) => project !== featured);
  const filteredProjects = useMemo(() => {
    if (activeTech) {
      return projects.filter((project) => projectMatchesTech(project, activeTech));
    }
    return activeFilter === 'All'
      ? projects
      : projects.filter((project) => project.category === activeFilter || (activeFilter === 'AI' && project.tags?.includes('AI')));
  }, [activeFilter, activeTech]);

  useEffect(() => {
    if (selectedTech?.tech) {
      setActiveFilter('All');
      setSelectedProject(null);
    }
  }, [selectedTech]);

  const navigateProject = useCallback((direction) => {
    if (!selectedProject) return;
    const currentIndex = projects.findIndex((project) => project.title === selectedProject.title);
    const nextIndex = (currentIndex + direction + projects.length) % projects.length;
    setProjectDirection(direction);
    setSelectedProject(projects[nextIndex]);
  }, [selectedProject]);

  useEffect(() => {
    if (!selectedProject) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKey = (event) => {
      if (event.key === 'Escape') setSelectedProject(null);
      if (event.key === 'ArrowRight') navigateProject(1);
      if (event.key === 'ArrowLeft') navigateProject(-1);
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [selectedProject, navigateProject]);


  useEffect(() => {
    const handleAssistantProjectOpen = (event) => {
      const slug = event.detail?.slug;
      if (!slug) return;
      const project = projects.find((item) =>
        item.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') === slug
      );
      if (project) {
        setProjectDirection(1);
        setSelectedProject(project);
      }
    };
    window.addEventListener('portfolio:open-project', handleAssistantProjectOpen);
    return () => window.removeEventListener('portfolio:open-project', handleAssistantProjectOpen);
  }, []);

  const openProject = (project) => { setProjectDirection(1); setSelectedProject(project); };
  const projectCard = (project, index) => (
    <motion.article
      key={project.title}
      layout
      id={`project-${project.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`} className="project-card"
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: reduceMotion ? 0 : 0.45, delay: reduceMotion ? 0 : (index % 3) * 0.07 }}
      whileHover={reduceMotion ? undefined : { y: -5 }}
    >
      <button type="button" className="project-card-visual" onClick={() => openProject(project)} aria-label={`View ${project.title} details`}>
        <img src={project.image} alt={`${project.title} preview`} loading="lazy" />
        <span className="project-card-arrow">↗</span>
      </button>
      <div className="project-card-info">
        <div className="project-card-title-line"><h3>{project.title}</h3></div>
        <p>{project.short}</p>
      </div>
    </motion.article>
  );

  return (
    <section className="projects" id="projects">
      <div className="max-width projects-shell">
        <header className="projects-header">
          <div className="projects-heading-copy">
            <span className="section-kicker">THE WORK</span>
            <h2 className="title">Selected projects</h2>
            <p className="projects-lead">A selection of applications, tools, and experiments I have built.</p>
          </div>
          <div className="project-filters" aria-label="Filter projects">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                className={`filter-btn ${!activeTech && activeFilter === filter ? 'active' : ''}`}
                onClick={() => {
                  onClearTech?.();
                  setActiveFilter(filter);
                }}
              >
                {filter}
              </button>
            ))}
          </div>
        </header>

        {activeTech && (
          <div className="projects-tech-banner" role="status">
            <span>
              SHOWING {String(filteredProjects.length).padStart(2, '0')} PROJECT{filteredProjects.length === 1 ? '' : 'S'} USING <strong>{activeTech}</strong>
            </span>
            <button type="button" className="projects-tech-clear" onClick={() => onClearTech?.()}>
              Show all projects ×
            </button>
          </div>
        )}

        {!activeTech && activeFilter === 'All' && featured && (
          <motion.article id="project-saffron-stone" className="project-feature" initial={reduceMotion ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: reduceMotion ? 0 : 0.5 }}>
            <button type="button" className="project-feature-image" onClick={() => openProject(featured)} aria-label={`Open ${featured.title} details`}>
              <img src={featured.image} alt={`${featured.title} preview`} loading="lazy" />
              <span className="project-feature-arrow">↗</span>
            </button>
            <div className="project-feature-copy">
              <div className="project-feature-meta"><span>{featured.category}</span><span>FEATURED PROJECT</span></div>
              <h3>{featured.title}</h3>
              <p className="project-feature-tagline">{featured.description}</p>
              <p>{featured.short}</p>
              <div className="project-card-stack">{featured.stack.map((tech) => <span key={tech}>{tech}</span>)}</div>
              <button type="button" className="project-explore" onClick={() => openProject(featured)}>Explore project <span>↗</span></button>
            </div>
          </motion.article>
        )}

        <div className="projects-grid" aria-label="Project gallery">
          <AnimatePresence mode="popLayout">
            {(!activeTech && activeFilter === 'All' ? otherProjects : filteredProjects).map(projectCard)}
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && <motion.div className="project-modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedProject(null)}>
          <div className="project-carousel-orbit" aria-label="Project navigation"><button type="button" className="project-orbit-arrow project-orbit-prev" onClick={(event) => { event.stopPropagation(); navigateProject(-1); }} aria-label="Previous project"><span className="orbit-arrow-glyph">‹</span></button><div className="project-orbit-progress" aria-label={`Project ${projects.findIndex((project) => project.title === selectedProject.title) + 1} of ${projects.length}`}>{projects.map((project, index) => <span key={project.title} className={project.title === selectedProject.title ? "active" : ""} />)}</div><button type="button" className="project-orbit-arrow project-orbit-next" onClick={(event) => { event.stopPropagation(); navigateProject(1); }} aria-label="Next project"><span className="orbit-arrow-glyph">›</span></button></div><motion.div className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-modal-title" initial={reduceMotion ? false : { opacity: 0, y: 18, scale: .985 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: .985 }} onClick={(e) => e.stopPropagation()} onTouchStart={(event) => { const touch = event.touches[0]; touchStartRef.current = { x: touch.clientX, y: touch.clientY }; }} onTouchEnd={(event) => { if (!touchStartRef.current) return; const touch = event.changedTouches[0]; const dx = touch.clientX - touchStartRef.current.x; const dy = touch.clientY - touchStartRef.current.y; touchStartRef.current = null; if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.25) navigateProject(dx < 0 ? 1 : -1); }}>
            <button type="button" className="project-modal-close" onClick={() => setSelectedProject(null)} aria-label="Close project details">×</button>
            <div className="project-modal-visual"><img src={selectedProject.image} alt={`${selectedProject.title} preview`} /></div>
            <motion.div key={selectedProject.title} className="project-modal-body" initial={reduceMotion ? false : { opacity: 0, x: projectDirection * 38 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: reduceMotion ? 0 : 0.24, ease: "easeOut" }}>
              <div className="project-modal-header"><span className="project-modal-number">{selectedProject.number}</span><span className="project-modal-category">{selectedProject.category}</span></div>
              <h3 id="project-modal-title">{selectedProject.title}</h3>
              
              <p className="project-modal-description">{selectedProject.overview}</p>
              <div className="project-modal-actions">
                {selectedProject.demo && <a href={selectedProject.demo} target="_blank" rel="noreferrer noopener"><FontAwesomeIcon icon={faExternalLinkAlt}/><span>Live demo</span></a>}
                {selectedProject.github && <a href={selectedProject.github} target="_blank" rel="noreferrer noopener"><FontAwesomeIcon icon={faGithub}/><span>Source code</span></a>}
              </div>
              <div className="project-modal-grid">
                <div><h4>What I worked on</h4><p>{selectedProject.contribution}</p></div>
                <div className="project-modal-technology"><h4>Built with</h4><div className="modal-techs">{selectedProject.stack.map((tech) => <span key={tech}>{tech}</span>)}</div></div>
              </div>
            </motion.div>
          </motion.div></motion.div>}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
