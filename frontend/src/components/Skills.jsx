import React from 'react';

const skills = [
  'React.js','Spring Boot','Python','MySQL','Docker','AWS','Git/GitHub','REST APIs'
];

export default function Skills(){
  return (
    <section id="skills" className="section">
      <h2>Skills</h2>
      <div className="skills-grid">
        {skills.map(s=> (
          <div className="skill-card" key={s}>
            <h3>{s}</h3>
          </div>
        ))}
      </div>
    </section>
  )
}
