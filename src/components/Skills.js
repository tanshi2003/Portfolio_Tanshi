import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FaCode, FaDatabase, FaBrain, FaLayerGroup } from 'react-icons/fa';

const categories = [
  { code: '01', title: 'Frontend', icon: <FaLayerGroup /> },
  { code: '02', title: 'Backend & Databases', icon: <FaDatabase /> },
  { code: '03', title: 'Programming Languages', icon: <FaCode /> },
  { code: '04', title: 'AI, Data & Tools', icon: <FaBrain /> },
];

export default function Skills() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="skills skills-category-only" id="skills">
      <div className="skills-shell skills-category-shell">
        <div className="skills-category-heading">
          <span className="skills-kicker">SKILLS &amp; TECHNOLOGIES</span>
          <h2 className="skills-title">My tech <em>stack.</em></h2>
        </div>
        <div className="skills-category-list">
          {categories.map((category, index) => (
            <motion.div
              className="skills-category-line"
              key={category.code}
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: reduceMotion ? 0 : 0.35, delay: reduceMotion ? 0 : index * 0.06 }}
            >
              <span className="skills-category-code">{category.code}</span>
              <span className="skills-category-symbol" aria-hidden="true">{category.icon}</span>
              <h3>{category.title}</h3>
              <span className="skills-category-arrow" aria-hidden="true">↗</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
