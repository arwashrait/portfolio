
import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';

const projects = [
  {
    title: 'E-commerce Website',
    description: 'A full-featured online store built with React and a modern UI.',
  },
  {
    title: 'Task Management App',
    description: 'A productivity app for managing daily tasks with state management.',
  },
  {
    title: 'Portfolio Website',
    description: 'A responsive personal portfolio site (this one!) using React Bootstrap.',
  },
];

const Portfolio = () => {
  return (
    <section id="portfolio" className="py-5">
      <Container>
        <h2 className="text-center mb-5">My Portfolio</h2>
        <Row xs={1} md={2} lg={3} className="g-4">
          {/* 'g-4' adds gutter (spacing) between the grid items */}
          {/* xs=1 means 1 card per row on extra small screens, md=2 for 2 on medium, etc. */}
          {projects.map((project, index) => (
            <Col key={index}>
              {/* React Bootstrap's Card component */}
              <Card className="h-100 shadow-sm"> {/* h-100 ensures all cards are the same height */}
                {/* Optional: Add Card.Img here if you have project images */}
                <Card.Body>
                  <Card.Title>{project.title}</Card.Title>
                  <Card.Text>{project.description}</Card.Text>
                  {/* <Card.Link href="#">View Project</Card.Link> */}
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default Portfolio;