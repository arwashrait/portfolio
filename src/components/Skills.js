
import React from 'react';
import { Container, Row, Col, ProgressBar } from 'react-bootstrap';

const skills = [
  { name: 'HTML/CSS', level: 95, variant: 'info' }, // Added variant for color
  { name: 'JavaScript', level: 70, variant: 'warning' },
  { name: 'React', level: 30, variant: 'primary' },
  { name: 'Bootstrap', level: 80, variant: 'success' },
  { name: 'Node.js', level: 20, variant: 'danger' },
  { name: 'Git', level: 40, variant: 'secondary' },
];

const Skills = () => {
  return (
    <section id="skills" className="py-5 bg-light">
      <Container>
        <h2 className="text-center mb-5">My Skills</h2>
        <Row className="justify-content-center">
          {/* 'md=6' ensures 2 skill bars per row on medium screens, 'lg=4' for 3 on large screens */}
          {skills.map((skill) => (
            <Col md={6} lg={4} className="mb-4" key={skill.name}>
              <h5 className="mb-2">{skill.name}</h5>
              {/* React Bootstrap's ProgressBar component */}
              <ProgressBar 
                now={skill.level} 
                label={`${skill.level}%`} 
                variant={skill.variant}
                animated // Optional: adds a nice animation
              />
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default Skills;