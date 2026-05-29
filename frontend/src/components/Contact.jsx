import React, { useState } from 'react';
import axios from 'axios';
import { FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa';

export default function Contact(){
  const [form, setForm] = useState({name:'',email:'',message:''});
  const [status, setStatus] = useState('');

  function submit(e){
    e.preventDefault();
    // For demo, just show success. In real app, wire to backend/email service.
    setStatus('Message sent (demo)');
    setForm({name:'',email:'',message:''});
  }

  return (
    <section id="contact" className="section">
      <h2>Contact</h2>
      <div className="contact-grid">
        <form className="contact-form" onSubmit={submit}>
          <input placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required />
          <input placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required />
          <textarea placeholder="Message" value={form.message} onChange={e=>setForm({...form,message:e.target.value})} required />
          <button className="btn primary" type="submit">Send</button>
          {status && <p className="muted">{status}</p>}
        </form>
        <div className="contact-info">
          <p>Connect with me:</p>
          <div className="icons">
            <a href="#" aria-label="LinkedIn"><FaLinkedin /></a>
            <a href="#" aria-label="GitHub"><FaGithub /></a>
            <a href="mailto:youremail@example.com" aria-label="Email"><FaEnvelope /></a>
          </div>
        </div>
      </div>
    </section>
  )
}
