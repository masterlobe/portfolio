import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hi everyone! I’m <span className="purple">Aayush Shah</span>.
            <br />
            I’m a <span className="purple">Full Stack Developer</span> and Computer Science student with a strong focus on backend development and system design.
            <br />
            I enjoy building complete products — from robust APIs and databases to clean, user-friendly interfaces.
            <br />
            <br />
            Outside of coding, I like exploring ideas around technology, business, and how software can solve real-world problems.
          </p>

          <ul>
            <li className="about-activity">
              <ImPointRight /> Building Full Stack Projects 💻
            </li>
            <li className="about-activity">
              <ImPointRight /> Exploring Startups & Business Ideas 🚀
            </li>
            <li className="about-activity">
              <ImPointRight /> Learning New Technologies & Systems 🧠
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)" }}>
            "Build systems that solve problems, and businesses that last."
          </p>
          <footer className="blockquote-footer">Aayush Shah</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
