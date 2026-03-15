import React from 'react';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: 'Sport Shoe Website',
      description: 'A stylish and responsive e-commerce frontend for sport shoes, built using React and Vite. Features dynamic product listings, filter options, clean UI, and smooth navigation.',
      image: '/Screenshot 2025-10-30 123652.png',
      tags: ['Html', 'CSS', 'Javascript'],
      githubUrl: 'https://github.com/yourusername/sport-shoe',
      liveUrl: 'https://tiwahar12.github.io/footwin-Ecommerce-website/',
    },
    {
      id: 2,
      title: 'Crypto Market Place',
      description: 'Crypto Marketplace is a secure and user-friendly platform for buying, selling, and tracking cryptocurrencies in real time. It features live market data, smooth trading functionality, and a modern interface for seamless digital asset management.',
      image: '/Screenshot 2025-12-11 114705.png',
      tags: ['Html', 'CSS', 'React'],
      githubUrl: 'https://github.com/yourusername/blog-app',
      liveUrl: 'https://cryptocurrency-green.vercel.app/',
    },
    {
      id: 3,
      title: 'Portfolio Website',
      description: 'This portfolio site you are viewing built using React and Vite. It showcases my skills, projects, and contact info with a clean responsive layout.',
      image: '/portfolio.png',
      tags: ['React', 'Vite', 'CSS'],
      githubUrl: 'https://github.com/yourusername/portfolio',
      liveUrl: 'https://tiwahar-portfolio.com',
    },
    
  ];

  const GithubIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
    </svg>
  );

  const ExternalLinkIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
      <polyline points="15 3 21 3 21 9"></polyline>
      <line x1="10" y1="14" x2="21" y2="3"></line>
    </svg>
  );

  const EyeIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
      <circle cx="12" cy="12" r="3"></circle>
    </svg>
  );

  return (
    <section className="projects" id="projects">
      <div className="projects-container">
        <h2>My Projects</h2>
        <div className="project-scroll-wrapper">
          <div className="project-scroll-container">
            {projects.map((project) => (
              <div key={project.id} className="project-card-modern">
                <div className="project-image">
                  <img src={project.image} alt={project.title} />
                  <div className="project-overlay"></div>
                </div>
                <div className="project-content">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-tags">
                    {project.tags.map((tag, index) => (
                      <span key={index} className="tag">{tag}</span>
                    ))}
                  </div>
                  <div className="project-actions">
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-demo">
                      <EyeIcon />
                      <span>Demo</span>
                    </a>
                    
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <p className="scroll-hint">← Scroll to see more projects →</p>
      </div>
    </section>
  );
};

export default Projects;