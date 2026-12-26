
import React, { useCallback, useEffect, useRef, useState } from 'react';
import Typed from 'typed.js';
import {
  FaGithub,
  FaLinkedinIn
} from 'react-icons/fa6';
import './HomeCinematic.css';

const greetings = [
  'Hello', 'Hola', 'Bonjour', 'Ciao', 'Olá', 'Hallo', 'Xin chào', 'Ahoj', 'Dobrý deň',
  'Cześć', 'Dzień dobry', 'Здравей', 'Здраво', 'Bună', 'Salut', 'Tere',
  'Sveiki', 'Labas', 'Moikka', 'Hei', 'Halló', 'Sawubona', 'Molo', 'Jambo',
  'Habari', 'Ẹ káàbọ̀', 'Sannu', 'Mbote', 'Moni', 'Kedu', 'Nnọọ', 'Akwaba',
  'Bula', 'Kia ora', 'Mālō e lelei', 'Talofa', 'Ia orana', 'Kamusta',
  'Mabuhay', 'Selamat', 'Halo', 'Yassas', 'Salam', 'Szia',
  'Jó napot', 'Witaj', 'Pozdrav', 'Bok', 'Dobar dan', 'God dag', 'Hej',
  'Guten Tag', 'Goedendag', 'Welkom'
];

const wallColumns = [
  ['pw', 'work-7', 'ttt', 'work-9'],
  ['rw', 'framecheck', 'work-11', 'snake'],
  ['work-11', 'work-4', 'rps', 'rw']
];

const Home = () => {
  const stageRef = useRef(null);
  const typedRef = useRef(null);
  const [greeting, setGreeting] = useState('Hello');

  const changeGreeting = useCallback(() => {
    setGreeting((current) => {
      const choices = greetings.filter((word) => word !== current);
      return choices[Math.floor(Math.random() * choices.length)];
    });
  }, []);

  useEffect(() => {
    changeGreeting();

    const handleHomeVisit = () => changeGreeting();

    const handleHashChange = () => {
      if (
        window.location.hash === '#home' ||
        window.location.hash === '#/'
      ) {
        changeGreeting();
      }
    };

    window.addEventListener('portfolio:home', handleHomeVisit);
    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('pageshow', handleHomeVisit);

    return () => {
      window.removeEventListener('portfolio:home', handleHomeVisit);
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('pageshow', handleHomeVisit);
    };
  }, [changeGreeting]);

  // The wall of project screens drifts with scroll and tilts toward the pointer.
  useEffect(() => {
    const stage = stageRef.current;
    const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!stage || still) return undefined;

    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;
    const paint = () => {
      frame = 0;
      stage.style.setProperty('--drift', `${Math.min(window.scrollY, 1000) * 0.22}px`);
      stage.style.setProperty('--tilt-x', `${pointerY * -5}deg`);
      stage.style.setProperty('--tilt-y', `${pointerX * 7}deg`);
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(paint); };
    const onPointer = (event) => {
      if (event.pointerType !== 'mouse') return;
      pointerX = event.clientX / window.innerWidth - 0.5;
      pointerY = event.clientY / window.innerHeight - 0.5;
      queue();
    };

    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('pointermove', onPointer, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('pointermove', onPointer);
    };
  }, []);

  useEffect(() => {
    if (!typedRef.current) return undefined;

    const typed = new Typed(typedRef.current, {
      strings: [
        'AI Product Engineering',
        'Full-stack Development',
        'AI Agents & Automation'
      ],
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
    <section className="home home-cinematic" id="home" ref={stageRef}>
      <div className="hc-wall-view" aria-hidden="true">
        <div className="hc-wall">
          {wallColumns.map((column) => (
            <div className="hc-column" key={column[0]}>
              {column.map((shot) => (
                <img key={shot} src={`${process.env.PUBLIC_URL}/images/web/${shot}.webp`} alt="" />
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="hc-shade" aria-hidden="true" />

      <div className="hc-editorial max-width">
        <div className="hc-copy">
          <p className="hc-hello">
            <span key={greeting} className="hc-greeting-word">{greeting}</span>
            , I'm Tanshi Khandelwal, software engineer
          </p>

          <h1>Ideas into<br />experiences</h1>

          <p className="hc-description">
            I build thoughtful digital products, full-stack applications and
            AI-powered workflows. From the first sketch to the final deploy,
            I like making complex things feel simple.
          </p>

          <p className="hc-speciality">
            Focusing on <b ref={typedRef} />
          </p>

          <div className="hc-actions">
            <a className="hc-primary" href="#projects">Explore my work</a>
            <a className="hc-secondary" href="mailto:tanshikhandelwal03@gmail.com">Let's talk</a>
          </div>
        </div>
      </div>

      <div className="hc-bottom max-width">
        <div className="hc-socials">
          <a
            href="https://github.com/tanshi2003"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/tanshi-khandelwal-30a1b8209"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedinIn />
          </a>
        </div>
      </div>

    </section>
  );
};

export default Home;
