import React from "react";
import { Container, Row, Col } from "react-bootstrap";
// import myImg from "../../Assets/avatar.svg";
// import Tilt from "react-parallax-tilt";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={8} className="home-about-description">
            <h1 style={{ fontSize: "2.6em" }}>
              LET ME <span className="highlight"> INTRODUCE </span> MYSELF
            </h1>
            <p className="home-about-body">
              I’m a Software Engineer and Game Developer who loves transforming ideas into
              a functioning reality. I like to blend programming with creativity and therefore enjoy gameplay and tools
              programming to support other creatives on my team and continuously look to improve my code quality.
              <br />
              <br />
              I’m proficient in
              <i>
                <b className="highlight">
                  {" "}
                  C# and Unity{" "}
                </b>
              </i>
              - and through my recent work experiences I've learnt how to apply AI-assisted programming efficiently. 
              I am thus able to work both in AI-free teams and teams that utilize AI to aid in development.
              <br />
              <br />
              My key areas of interest include developing
              <i>
                <b className="highlight">
                  {" "}
                  games (duh), tools to support the dev teams,{" "}
                </b>
              </i>
              and exploring new ways to build gameplay systems and system architecture.
              <br />
              <br />
            </p>
          </Col>
          {/* <Col md={4} className="myAvtar">
            <Tilt>
              <img src={myImg} className="img-fluid" alt="avatar" />
            </Tilt>
          </Col> */}
        </Row>
      </Container>
    </Container>
  );
}
export default Home2;
