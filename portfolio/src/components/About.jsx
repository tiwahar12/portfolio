import React from 'react';
import './About.css';

const About = () => {
  return (
    <section className="about" id="about">
      <div className="about-container">
        <h2>About Me</h2>
        <div className="about-content">
          <p>
            Hello! I'm <strong>Tiwahar</strong>, a passionate Full Stack Python Developer in training. I'm currently learning to build powerful and responsive web applications using technologies like <strong>Python, Django, Flask, React, JavaScript, HTML, CSS</strong>, and more.
          </p>
          <p>
            I enjoy solving real-world problems, writing clean and maintainable code, and continuously learning new tools and frameworks in the software development ecosystem. My goal is to become a skilled full stack developer capable of building complete web solutions from front to back.
          </p>
          <p>
            When I’m not coding, you’ll find me exploring tech blogs, working on side projects, or diving deeper into backend architectures and APIs.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;