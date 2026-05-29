import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App(){
  const [dark, setDark] = useState(false);
  useEffect(()=>{
    document.documentElement.setAttribute('data-theme', dark? 'dark' : 'light');
  },[dark]);

  return (
    <>
      <Navbar dark={dark} setDark={setDark} />
      <main>
        <Home />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
