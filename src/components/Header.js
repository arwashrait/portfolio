
import React from 'react';
// Import React Bootstrap components
import { Navbar, Nav, Container } from 'react-bootstrap'; 
// Note: We no longer need the useState hook to manage menu state,
// as the Navbar component handles it internally.

const Header = () => {
  return (
    // 'fixed="top"' keeps the navbar visible at the top when scrolling
    // 'bg="dark"' for a dark background, 'variant="dark"' for light text
    <Navbar bg="dark" variant="dark" expand="lg" fixed="top">
      {/* Container is essential for proper Bootstrap alignment */}
      <Container> 
        <Navbar.Brand href="#home">Portfolio</Navbar.Brand>
        
        {/* Navbar.Toggle enables the hamburger menu on small screens */}
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        
        {/* Navbar.Collapse controls the content that collapses */}
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            {/* 'ms-auto' pushes the links to the right */}
            <Nav.Link href="#home">Home</Nav.Link>
            <Nav.Link href="#about">About</Nav.Link>
            <Nav.Link href="#skills">Skills</Nav.Link>
            <Nav.Link href="#portfolio">Portfolio</Nav.Link>
            <Nav.Link href="#footer">Contact</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;