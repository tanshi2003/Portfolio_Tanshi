import React, { useEffect, useState } from 'react';
import { HashLink as Link } from 'react-router-hash-link';
import { FaArrowUpRightFromSquare, FaBars, FaXmark } from 'react-icons/fa6';

const links = [
  ['About', 'about'],
  ['Services', 'services'],
  ['Stack', 'skills'],
  ['Work', 'projects'],
  ['Contact', 'contact'],
];

export default function Navbar() {
  const [isSticky, setSticky] = useState(false);
  const [isMenuActive, setMenuActive] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const onScroll = () => setSticky(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const sections = ['home', ...links.map(([, id]) => id)]
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    if (!('IntersectionObserver' in window)) {
      return () => window.removeEventListener('scroll', onScroll);
    }
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(visible.target.id);
    }, { rootMargin: '-28% 0px -58% 0px', threshold: [0, .1, .25, .5] });
    sections.forEach((section) => observer.observe(section));
    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle('menu-open', isMenuActive);
    return () => document.body.classList.remove('menu-open');
  }, [isMenuActive]);

  return (
    <header className={`navbar navbar-centered ${isSticky ? 'sticky' : ''} ${isMenuActive ? 'menu-open' : ''}`}>
      <nav className="nav-inner nav-centered-inner" aria-label="Main navigation">
        <Link className="logo" to="/#home" onClick={() => { setMenuActive(false); setActive('home'); }} aria-label="Tanshi Khandelwal home">
          <span className="logo-mark">T<span>.</span>K</span>
        </Link>
        <ul className={`menu menu-centered ${isMenuActive ? 'active' : ''}`}>
          {links.map(([label, id], index) => (
            <li key={id}>
              <Link className={active === id ? 'active' : ''} to={`/#${id}`} smooth scroll={(el) => el.scrollIntoView({ behavior: 'smooth', block: 'start' })} onClick={() => { setMenuActive(false); setActive(id); }}>
                <span>{label}</span>
              </Link>
            </li>
          ))}
          <li className="mobile-resume"><a href={`${process.env.PUBLIC_URL}/resume.pdf`} target="_blank" rel="noreferrer" onClick={() => setMenuActive(false)}>Resume <FaArrowUpRightFromSquare /></a></li>
        </ul>
        <a className="nav-resume" href={`${process.env.PUBLIC_URL}/resume.pdf`} target="_blank" rel="noreferrer">Resume <FaArrowUpRightFromSquare /></a>
        <button type="button" className="menu-toggle" aria-label={isMenuActive ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={isMenuActive} onClick={() => setMenuActive(!isMenuActive)}>
          {isMenuActive ? <FaXmark /> : <FaBars />}
        </button>
      </nav>
    </header>
  );
}
