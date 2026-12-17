import React, { useEffect, useRef } from 'react';
import Typed from 'typed.js';
import { FaArrowUpRightFromSquare, FaArrowDown, FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import './HomeCinematic.css';

const Home = () => {
  const typedRef = useRef(null);

  useEffect(() => {
    if (!typedRef.current) return undefined;
    const typed = new Typed(typedRef.current, {
      strings: ['AI Product Engineering', 'Full-stack Development', 'AI Agents & Automation'],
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

  return (
    <section className="home home-cinematic" id="home">
      <div className="hc-grain" aria-hidden="true" />
      <div className="hc-orb hc-orb-one" aria-hidden="true" />
      <div className="hc-orb hc-orb-two" aria-hidden="true" />
      <div className="hc-topline">
        <span><i /> AVAILABLE FOR GOOD IDEAS</span>
        <span>DELHI · INDIA <b> / </b> 28°36'N</span>
      </div>

      <div className="hc-editorial max-width">
        <div className="hc-copy">
          <p className="hc-kicker"><span>01</span> SOFTWARE ENGINEER · AI BUILDER</p>
          <p className="hc-hello">Hello, I'm Tanshi.</p>
          <h1>Ideas into<br /><em>experiences.</em></h1>
          <p className="hc-description">I build thoughtful digital products, full-stack applications and AI-powered workflows. From the first sketch to the final deploy, I like making complex things feel simple.</p>
          <div className="hc-speciality"><span>FOCUSING ON</span><b ref={typedRef} /></div>
          <div className="hc-actions">
            <a className="hc-primary" href="#projects">Explore my work <FaArrowUpRightFromSquare /></a>
            <a className="hc-secondary" href="mailto:tanshikhandelwal03@gmail.com">Let's talk <span>↗</span></a>
          </div>
        </div>

        <div className="hc-gallery" aria-label="Selected project previews">
          <div className="hc-gallery-orbit" />
          <figure className="hc-shot hc-shot-main">
            <img src={`${process.env.PUBLIC_URL}/images/rw.png`} alt="Restaurant platform project preview" />
            <figcaption><span>01 / PRODUCT EXPERIENCE</span><b>Saffron & Stone</b></figcaption>
          </figure>
          <figure className="hc-shot hc-shot-top">
            <img src={`${process.env.PUBLIC_URL}/images/framecheck.png`} alt="FrameCheck video quality project preview" />
            <figcaption><span>02 / AI TOOLING</span><b>FrameCheck</b></figcaption>
          </figure>
          <figure className="hc-shot hc-shot-bottom">
            <img src={`${process.env.PUBLIC_URL}/images/work-7.png`} alt="Sunset Point Hotel platform preview" />
            <figcaption><span>03 / FULL STACK + AI</span><b>Sunset Point Hotel</b></figcaption>
          </figure>
          <div className="hc-stamp"><span>BUILD</span><b>✳</b><span>WITH INTENT</span></div>
        </div>
      </div>

      <div className="hc-bottom max-width">
        <div className="hc-stack"><span>IN MY TOOLKIT</span><b>REACT</b><i /> <b>PYTHON</b><i /> <b>JAVASCRIPT</b><i /> <b>AI SYSTEMS</b></div>
        <div className="hc-socials">
          <a href="https://github.com/tanshi2003" target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
          <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedinIn /></a>
        </div>
      </div>
      <a className="hc-scroll" href="#about"><span>SCROLL TO EXPLORE</span><FaArrowDown /></a>
    </section>
  );
};

export default Home;
