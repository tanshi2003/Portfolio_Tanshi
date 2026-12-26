import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Experience from './components/Experience';
import Services from './components/Services';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import PortfolioAssistant from './components/PortfolioAssistant';
import './App.css';
import './components/Sections.css';

function App() {
  const [selectedStackTech, setSelectedStackTech] = useState(null);

  useEffect(() => {
    const nodes = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      nodes.forEach((node) => node.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const handleSelectStackTech = (tech) => {
    setSelectedStackTech({ tech, nonce: Date.now() });
    const projectsEl = document.getElementById('projects');
    if (projectsEl) {
      projectsEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <Router>
      <div className="App">
        <Navbar />
        <main>
          <Home />
          <About />
          <Experience />
          <Services />
          <Skills onSelectTech={handleSelectStackTech} />
          <Projects
            selectedTech={selectedStackTech}
            onClearTech={() => setSelectedStackTech(null)}
          />
          <Contact />
          <PortfolioAssistant />
        </main>
        <footer className="site-footer">
          <div className="footer-inner">
            <span>© {new Date().getFullYear()} Tanshi Khandelwal</span>
            <span>Designed with intention. Built with code.</span>
            <a href="#home">Back to top ↑</a>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
