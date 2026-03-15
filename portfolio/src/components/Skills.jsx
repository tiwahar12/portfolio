import React from 'react';
import './Skills.css';

const skillsLeft = [
  { name: 'HTML', level: 95, image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
  { name: 'CSS', level: 90, image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
  { name: 'Bootstrap', level: 90, image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg' },
  { name: 'JavaScript', level: 85, image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
  { name: 'React.js', level: 80, image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
];

const skillsRight = [
  { name: 'Python', level: 90, image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
  { name: 'Django', level: 85, image: 'https://cdn.worldvectorlogo.com/logos/django.svg' },
  { name: 'Git & GitHub', level: 85, image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
  { name: 'SQL', level: 75, image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
  { name: 'REST APIs', level: 80, image: 'https://cdn-icons-png.flaticon.com/512/2164/2164832.png' },
];

const Skills = () => {
  return (
    <section className="skills" id="skills">
      <div className="skills-container">
        <h2>My Skills</h2>
        <p className="skills-description">
           I have a strong foundation in both frontend and backend technologies. With a passion for building responsive, user-friendly applications and writing clean, maintainable code, I continually expand my skill set to stay up-to-date with modern development tools and practices.
        </p>
        <div className="skills-columns">
          <div className="skills-list">
            {skillsLeft.map((skill, index) => (
              <div className="skill" key={index}>
                <div className="skill-header">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <img src={skill.image} alt={skill.name} style={{ width: '24px', height: '24px' }} />
                    <span>{skill.name}</span>
                  </div>
                  <span>{skill.level}%</span>
                </div>
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          <div className="skills-list">
            {skillsRight.map((skill, index) => (
              <div className="skill" key={index}>
                <div className="skill-header">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <img src={skill.image} alt={skill.name} style={{ width: '24px', height: '24px' }} />
                    <span>{skill.name}</span>
                  </div>
                  <span>{skill.level}%</span>
                </div>
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;