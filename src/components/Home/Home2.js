import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/avatar.svg";
import Tilt from "react-parallax-tilt";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={8} className="home-about-description">
            <h1 style={{ fontSize: "2.6em" }}>
              LET ME <span className="purple"> INTRODUCE </span> MYSELF
            </h1>
            <p className="home-about-body">
              I’m a passionate <b className="purple">Full Stack Developer</b> and Computer Science student who loves building products end‑to‑end — from backend logic to clean, user‑friendly interfaces.
              <br />
              <br />
              I work comfortably with
              <i>
                <b className="purple"> JavaScript, PHP, Python, and C++ </b>
              </i>
              and have a strong interest in backend development, APIs, databases, and system design.
              <br />
              <br />
              I enjoy creating
              <i>
                <b className="purple"> web applications, tech platforms, and scalable solutions </b>
              </i>
              that prioritize performance, clarity, and real‑world usability.
              <br />
              <br />
              Currently, I’m exploring how
              <b className="purple"> automation and AI </b>
              can be combined with solid engineering to solve practical problems and build impactful, scalable businesses.
            </p>
          </Col>
          <Col md={4} className="myAvtar">
            <Tilt>
              <img src={myImg} className="img-fluid" alt="avatar" />
            </Tilt>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}
export default Home2;
