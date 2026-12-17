import React, { useEffect, useState } from 'react';
import { HashLink as Link } from 'react-router-hash-link';
import { FaBars, FaXmark } from 'react-icons/fa6';

const links = [
  ['Overview', 'home'],
  ['About', 'about'],
  ['Experience', 'experience'],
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
    const sections = links.map(([, id]) => id)
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const onScroll = () => {
      setSticky(window.scrollY > 18);

      const activationLine = window.innerHeight * 0.28;
      const currentSection = [...sections].reverse()
        .find((section) => section.getBoundingClientRect().top <= activationLine);
      const isAtPageBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      setActive(isAtPageBottom ? sections[sections.length - 1]?.id : currentSection?.id || 'home');
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle('menu-open', isMenuActive);
    return () => document.body.classList.remove('menu-open');
  }, [isMenuActive]);

  return (
    <header className={`navbar navbar-centered ${isSticky ? 'sticky' : ''} ${isMenuActive ? 'menu-open' : ''}`}>
      <Link className="navbar-brand-mark" to="/#home" onClick={() => { setMenuActive(false); setActive('home'); window.dispatchEvent(new Event('portfolio:home')); }} aria-label="Tanshi Khandelwal home">
        <span className="brand-monogram">T<span>.</span>K</span>
        <span className="brand-caption">TANSHI KHANDELWAL</span>
      </Link>
      <nav className="nav-inner nav-centered-inner" aria-label="Main navigation">
        <ul className={`menu menu-centered ${isMenuActive ? 'active' : ''}`}>
          {links.map(([label, id], index) => (
            <li key={id}>
              <Link className={active === id ? 'active' : ''} to={`/#${id}`} smooth scroll={(el) => el.scrollIntoView({ behavior: 'smooth', block: 'start' })} onClick={() => { setMenuActive(false); setActive(id); if (id === 'home') window.dispatchEvent(new Event('portfolio:home')); }}>
                <span>{label}</span>
              </Link>
            </li>
          ))}
        </ul>
        <button type="button" className="menu-toggle" aria-label={isMenuActive ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={isMenuActive} onClick={() => setMenuActive(!isMenuActive)}>
          {isMenuActive ? <FaXmark /> : <FaBars />}
        </button>
      </nav>
    </header>
  );
}
