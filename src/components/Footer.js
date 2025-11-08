
import React from 'react';
import { Container, Row, Col, Nav } from 'react-bootstrap';
import { FaFacebook, FaTwitter, FaLinkedin, FaGithub, FaEnvelope, FaPhone } from 'react-icons/fa';

const Footer = () => {
  return (
    // Use the Bootstrap utility class 'bg-dark' and 'text-white'
    <footer className="bg-dark text-white py-4" id="footer">
      <Container>
        <Row className="justify-content-center border-bottom pb-3 mb-3">
          <Col md={6} className="text-center mb-3 mb-md-0">
            <h5 className="text-primary">Contact Us</h5>
            <div className="d-flex flex-column align-items-center">
              <div className="d-flex align-items-center mb-2">
                <FaEnvelope className="text-info me-2" />
                <span>arwashrait@gmail.com</span>
              </div>
              <div className="d-flex align-items-center">
                <FaPhone className="text-info me-2" />
                <span>01094962722</span>
              </div>
            </div>
          </Col>
        </Row>

        <Row className="text-center">
          <Col md={6} className="text-md-start mb-2 mb-md-0">
            <p className="mb-0">&copy; {new Date().getFullYear()} All rights reserved.</p>
          </Col>
          
          <Col md={6} className="text-md-end">
            <Nav as="div" className="justify-content-center justify-content-md-end">
              <Nav.Link href="https://linkedin.com" className="text-white mx-2" aria-label="LinkedIn">
                <FaLinkedin size={20} />
              </Nav.Link>
              <Nav.Link href="https://github.com" className="text-white mx-2" aria-label="GitHub">
                <FaGithub size={20} />
              </Nav.Link>
              <Nav.Link href="https://facebook.com" className="text-white mx-2" aria-label="Facebook">
                <FaFacebook size={20} />
              </Nav.Link>
              <Nav.Link href="https://twitter.com" className="text-white mx-2" aria-label="Twitter">
                <FaTwitter size={20} />
              </Nav.Link>
            </Nav>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;