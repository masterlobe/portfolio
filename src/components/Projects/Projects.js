import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";

import projectPlaceholder from "../../Assets/project.png";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={projectPlaceholder}
              isBlog={false}
              title="Smart Tender"
              description="A full-stack platform designed to simplify and digitalize the tendering process. Built with a backend-first approach, Smart Tender focuses on structured data handling, role-based access, and scalable architecture to support organizations managing tenders efficiently."
              demoLink="https://smarttender.vercel.app"
              ghLink="https://github.com/masterlobe/smartTender"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={projectPlaceholder}
              isBlog={false}
              title="ATM Pharmacy"
              description="A modern pharmacy website with a clean UI and a strong backend foundation. Features include structured product listings, category-based browsing, and optimized data fetching for performance, designed to provide a smooth experience for users."
              demoLink="https://atmpharmacy-1.onrender.com"
              ghLink="https://github.com/masterlobe/atmpharmacy"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={projectPlaceholder}
              isBlog={false}
              title="Dental Clinic Website – Figma Design"
              description="A high-fidelity Figma prototype for a dental clinic website focused on trust, clarity, and patient conversion. Designed with a clean layout, strong visual hierarchy, and appointment-first flow."
              demoLink="https://www.figma.com/proto/kToiOZC5DzmUjVyicv66mq/p1?node-id=1328-1445&t=x4ZjHY0mIUxfAWq4-1&scaling=scale-down&content-scaling=fixed&page-id=683%3A1446&starting-point-node-id=1328%3A1445"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={projectPlaceholder}
              isBlog={false}
              title="Dental Clinic Website – Figma Design (Alt)"
              description="An alternative dental clinic website prototype created in Figma with a minimal, modern aesthetic. Emphasizes readability, accessibility, and mobile-first design."
              demoLink="https://www.figma.com/proto/kToiOZC5DzmUjVyicv66mq/p1?node-id=1231-1234&t=7loquYAtIlDAIFYi-1&scaling=scale-down&content-scaling=fixed&page-id=683%3A1446&starting-point-node-id=1231%3A1234"
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
