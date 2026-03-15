import React from 'react';
import './Home.css';

const Home = () => {
  return (
    <section className="home" id="home">
      <div className="home-container">
        <div className="home-content">
          <h1>Hello, I'm <span>Tiwahar</span></h1>
          <h2>Aspiring Full Stack Python Developer</h2>
          <p>
            I’m currently learning full stack development with Python. I'm passionate about building web apps using Django, Flask, React, and more. I love solving problems, creating clean UI/UX, and continuously learning new technologies.
          </p>

          {/* Buttons Section */}
          <div className="home-buttons">
            <a href="#projects" className="btn">See My Projects</a>

            {/* Resume button (opens + download option) */}
            <a
              href="/TiwaharResume.pdf"
              className="btn"
              target="_blank"
              rel="noopener noreferrer"
            >
              Download CV
            </a>
          </div>

        </div>

        <div className="home-image">
          <img src="/portfolio2.jpeg" alt="Tiwahar" />
        </div>
      </div>
    </section>
  );
};

export default Home;
