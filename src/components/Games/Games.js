import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "../Projects/ProjectCards";
import Particle from "../Particle";
import novusdeus from "../../Assets/Projects/novusdeus.jpg"

function Games() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My <strong className="purple">Games</strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few games I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>

        {/* Novus Deus */}
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={novusdeus}
              title="Novus Deus"
              description="An side-scroller action game set in a dystopian world where you rescue your sister from a techno-religious cult. On this game I did almost all the coding - gameplay and combat, enemy and boss behavior, save system, scene management. This game was created in Unity and I used C# for coding."
              steamLink="https://store.steampowered.com/app/5299850/Novus_Deus"
            />
          </Col>

        </Row>
      </Container>
    </Container>
  );
}

export default Games;
