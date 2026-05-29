import React from 'react';
import { Link } from 'react-scroll';

export default function Home(){
  return (
    <section id="home" className="section hero">
      <div className="hero-inner">
        <h1>Konagandla Rithika</h1>
        <p className="role">CSE Student | Full Stack & DevOps Enthusiast</p>
        <div className="hero-actions">
          <Link to="projects" smooth={true} duration={500} className="btn primary">View Projects</Link>
          <Link to="contact" smooth={true} duration={500} className="btn">Contact Me</Link>
        </div>
      </div>
    </section>
  )
}
