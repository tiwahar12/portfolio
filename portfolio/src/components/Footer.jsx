import React from 'react';
import './Footer.css';
import { FaLinkedin ,  FaTwitter, FaGithub } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="contact-footer">
      <div className="social-icons">
        <a href="https://linkedin.com" target="_blank" rel="noreferrer"><FaLinkedin/></a>
        <a href="https://github.com/tiwahar12" target="_blank" rel="noreferrer"><FaGithub /></a>
        <a href="https://twitter.com" target="_blank" rel="noreferrer"><FaTwitter /></a>
      </div>
      <p>© {new Date().getFullYear()} Tiwahar T. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;