import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "../Projects/ProjectCards";
import novusdeus from "../../Assets/Projects/novusdeus.jpg"
import suzerain from "../../Assets/Projects/suzerain.jpg"
import pib from "../../Assets/Projects/pibcremental.jpg"

function Games() {
  return (
    <Container fluid className="project-section">
      <Container>
        <h1 className="project-heading">
          Games I've Worked On
        </h1>
        <p style={{ color: "white" }}>
          Here are a few games I've developed myself, worked on or helped on.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>

        {/* Novus Deus */}
        <Col md={4} className="project-card">
          <ProjectCard
            imgPath={novusdeus}
            title="Novus Deus"
            description="An side-scroller action game set in a dystopian world where you rescue your sister from a techno-religious cult. Developed by me and a few friends. On this game I did almost all the coding - gameplay and combat, enemy and boss behavior, save system, scene management. This game was created in Unity and I used C# for coding."
            steamLink="https://store.steampowered.com/app/5299850/"
          />
        </Col>

        {/* Suzerain */}
        <Col md={4} className="project-card">
          <ProjectCard
            imgPath={suzerain}
            title="Suzerain"
            description="A political, heavy narrative, interactive visual novel where you take control of a President and you choose how to govern the country. Developed by Torpor Games. I took part in porting the game to consoles (Switch, Xbox, PS5), implementing localization and am one of the main programmers on its new DLC's (The Neutral Lens and Galmland) where I implement needed features and gameplay elements."
            steamLink="https://store.steampowered.com/app/1207650/"
          />
        </Col>

        {/* Pibcremental */}
        <Col md={4} className="project-card">
          <ProjectCard
            imgPath={pib}
            title="Pibcremental"
            description="An idle-incremental clicker about growing a civilization of creatures called Pibbles in a giant tree. Developed by Arcane Cabinet. I have provided some additional help to the team by doing voluntary QA for their release."
            steamLink="https://store.steampowered.com/app/4573090/"
          />
        </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Games;
