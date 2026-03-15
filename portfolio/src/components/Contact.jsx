import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  // useState for each input field
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  // useState for success message
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevData => ({
      ...prevData,
      [name]: value
    }));
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setIsSubmitted(true);

    // Reset form
    setFormData({
      name: '',
      email: '',
      message: ''
    });

    // Optionally clear the success message after a few seconds
    setTimeout(() => setIsSubmitted(false), 4000);
  };

  return (
    <section className="contact" id="contact">
      <div className="contact-container">
        <h2>Contact Me</h2>
        <p>If you have any questions or opportunities, feel free to reach out!</p>

        {isSubmitted && <p className="success-msg">message sent successfully</p>}

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input 
              type="text" 
              id="name" 
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your Name"
              required 
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input 
              type="email" 
              id="email" 
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Your Email"
              required 
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea 
              id="message" 
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows="5" 
              placeholder="Your Message..."
              required 
            />
          </div>

          <button type="submit" className="submit-btn">Send Message</button>
        </form>
      </div>
    </section>
    
  );
};

export default Contact;