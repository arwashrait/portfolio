
import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';

const Hero = () => {
  return (
    // Use the Bootstrap utility class 'py-5' for vertical padding (padding-top & padding-bottom)
    <section id="home" className="py-5"> 
      <Container>
        <Row className="align-items-center">
          {/* Col is the heart of the Bootstrap grid. 'lg=6' makes it 50% width on large screens and up */}
          <Col lg={6} className="text-center text-lg-start mb-4 mb-lg-0 m-">
            {/* Bootstrap heading classes for better styling */}
            <h1 className="display-4 fw-bold m-3">Hi, I'm Arwa</h1> 
            <h2 className="text-secondary mb-4 m-3">Frontend Developer</h2>
            
            {/* Bootstrap Button component with a primary style */}
            <Button 
              href="#footer" 
              variant="primary" 
              size="lg"
              className="m-3"
            >
              Contact Me
            </Button>
          </Col>
          
          <Col lg={6} className="text-center">
            <img
              // src="/img/WhatsApp Image 2025-05-22 at 3.43.03 AM.jpeg"
              alt="Profile"
              className="img-fluid rounded-circle shadow-lg" // img-fluid for responsiveness, rounded-circle for shape
              style={{ maxWidth: '300px' }}
            />
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Hero;