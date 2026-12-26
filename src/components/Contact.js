import React from 'react';
import { FaGithub, FaInstagram, FaLinkedinIn, FaXTwitter } from 'react-icons/fa6';

const Contact = () => (
  <section className="x x-contact" id="contact">
    <div className="x-wrap">
      <h2>Let’s make<br />something useful</h2>
      <p className="x-text">Open to conversations around software engineering, AI-enabled products, automation, and interesting opportunities.</p>
      <a className="x-email" href="mailto:tanshikhandelwal03@gmail.com">tanshikhandelwal03@gmail.com</a>
      <div className="x-contact-foot">
        <a className="x-button" href="https://mail.google.com/mail/?view=cm&fs=1&to=tanshikhandelwal03@gmail.com" target="_blank" rel="noreferrer">Start a conversation</a>
        <span>Based in India</span>
        <div className="x-socials">
          <a href="https://github.com/tanshi2003" target="_blank" rel="noreferrer"><FaGithub /> GitHub</a>
          <a href="https://www.linkedin.com/in/tanshi-khandelwal-30a1b8209" target="_blank" rel="noreferrer"><FaLinkedinIn /> LinkedIn</a>
          <a href="https://www.instagram.com/_itstan.shi_/" target="_blank" rel="noreferrer"><FaInstagram /> Instagram</a>
          <a href="https://twitter.com/Tanshi_03" target="_blank" rel="noreferrer"><FaXTwitter /> X</a>
        </div>
      </div>
    </div>
  </section>
);

export default Contact;
