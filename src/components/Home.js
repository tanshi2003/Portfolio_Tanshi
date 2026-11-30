import React, { useEffect, useRef } from 'react';
import Typed from 'typed.js';
import { FaArrowUpRightFromSquare } from 'react-icons/fa6';

const Home = () => {
  const typedRef = useRef(null);
  const portraitRef = useRef(null);

  useEffect(() => {
    if (!typedRef.current) return;
    const typed = new Typed(typedRef.current, {
      strings: ['AI Product Engineering', 'Full-stack Development', 'Automation & LLM Evaluation'],
      typeSpeed: 48,
      backSpeed: 28,
      backDelay: 1500,
      startDelay: 700,
      loop: true,
      smartBackspace: true,
      showCursor: true,
    });
    return () => typed.destroy();
  }, []);

  const handleMouseMove = (event) => {
    const card = portraitRef.current;
    if (!card) return;
    const bounds = card.getBoundingClientRect();
    const px = (event.clientX - bounds.left) / bounds.width;
    const py = (event.clientY - bounds.top) / bounds.height;
    card.style.setProperty('--tilt-x', `${(0.5 - py) * 12}deg`);
    card.style.setProperty('--tilt-y', `${(px - 0.5) * 14}deg`);
  };

  const resetTilt = () => {
    const card = portraitRef.current;
    if (!card) return;
    card.style.setProperty('--tilt-x', '0deg');
    card.style.setProperty('--tilt-y', '0deg');
  };

  return (
    <section className="home" id="home">
      <div className="max-width home-layout">
        <div className="home-content">
          <p className="text-1">Hi, I'm Tanshi Khandelwal.</p>
          <h1 className="text-2">I build software<br /><span>with purpose.</span></h1>
          <div className="text-3">
            <span className="typing-label">I work in</span>
            <span className="typing" ref={typedRef} />
          </div>
          <p className="home-description">I work across full-stack development, AI-enabled workflows, and product quality, turning complex ideas into reliable, useful experiences.</p>
          <div className="home-actions">
            <a className="button button-primary" href="#projects">View my work <FaArrowUpRightFromSquare /></a>
            <a className="button button-quiet" href="https://mail.google.com/mail/?view=cm&fs=1&to=tanshikhandelwal03@gmail.com" target="_blank" rel="noreferrer">Get in touch</a>
          </div>
        </div>

        <aside className="home-portrait-stage" aria-label="Animated portrait of Tanshi">
          <div className="portrait-halo" />
          <div className="portrait-ring portrait-ring-a" />
          <div className="portrait-ring portrait-ring-b" />
          <div className="portrait-card" ref={portraitRef} onMouseMove={handleMouseMove} onMouseLeave={resetTilt}>
            <div className="portrait-photo-wrap">
              <img src={`${process.env.PUBLIC_URL}/images/tanshi.jpg`} alt="Tanshi Khandelwal" className="portrait-photo" />
              <div className="portrait-photo-shade" />
              <div className="portrait-photo-label" aria-hidden="true">
                <span>PROFILE / 01</span>
                <i />
              </div>
              <div className="portrait-signature">
                <span className="portrait-signature-rule" />
                <div><strong>Tanshi Khandelwal</strong><small>ENGINEER · BUILDER · EXPLORER</small></div>
              </div>
              <div className="portrait-sheen" />
            </div>
            <div className="portrait-card-edge" />
          </div>

          <div className="portrait-chip portrait-chip-ai"><i /> AI & Automation</div>
          <div className="portrait-chip portrait-chip-react"><span>✳</span> React / Node</div>
          <div className="portrait-chip portrait-chip-python"><span>⌘</span> Python</div>
        </aside>
      </div>
    </section>
  );
};

export default Home;
