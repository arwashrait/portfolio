
import React from 'react';
import { FaDownload } from 'react-icons/fa';

const About = () => {
  // Define the static file path as a constant
  const RESUME_FILE_PATH = '/public/Arwa_Shrait.pdf';

  // The handleDownload function is now completely removed.
  
  return (
    <section id="about" className="about-section">
      <div className="about-container">
        <h2 className="about-title">About Me</h2>
        <div className="about-content">
          <div className="about-education">
            <h3>Education & Experience</h3>
            <div className="education-item">
              <h5>Bachelor's in Computer Science</h5>
              <p className="education-detail">EELU-IT, 2024</p>
            </div>
          </div>
          {/* Improvement: Use a standard <a> tag with 'download' attribute.
            This leverages native browser functionality and is declarative React.
          */}
          <a
            href={RESUME_FILE_PATH}
            download="Arwa_Shrait.pdf" // The browser handles the download
            className="download-button" // Keep your existing styles
            aria-label="Download Resume"
          >
            <FaDownload className="download-icon" />
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
};

export default About;