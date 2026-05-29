import React from 'react';
import { Link } from 'react-scroll';
import { FaMoon, FaSun } from 'react-icons/fa';

export default function Navbar({dark, setDark}){
  return (
    <nav className="nav">
      <div className="nav-brand">Konagandla Rithika</div>
      <ul className="nav-links">
        <li><Link to="home" smooth={true} duration={500}>Home</Link></li>
        <li><Link to="about" smooth={true} duration={500}>About</Link></li>
        <li><Link to="skills" smooth={true} duration={500}>Skills</Link></li>
        <li><Link to="projects" smooth={true} duration={500}>Projects</Link></li>
        <li><Link to="contact" smooth={true} duration={500}>Contact</Link></li>
      </ul>
      <div className="nav-actions">
        <button onClick={()=>setDark(!dark)} className="icon-btn" aria-label="Toggle theme">
          {dark ? <FaSun /> : <FaMoon />}
        </button>
        <a href="/resume.pdf" className="btn primary" download>Resume</a>
      </div>
    </nav>
  )
}
