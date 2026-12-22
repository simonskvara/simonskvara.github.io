import React from "react";
import { Col, Row } from "react-bootstrap";
import CS from "../../Assets/TechIcons/csharp.svg";
import Python from "../../Assets/TechIcons/Python.svg";
import Git from "../../Assets/TechIcons/Git.svg";
import Unity from "../../Assets/TechIcons/unity.svg"
import Blender from "../../Assets/TechIcons/blender.svg";

function Techstack() {
  return (
    <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
      <Col xs={4} md={2} className="tech-icons">
        <img src={CS} alt="C++" className="tech-icon-images" />
        <div className="tech-icons-text">C#</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <img src={Git} alt="Git" className="tech-icon-images" />
        <div className="tech-icons-text">Git</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <img src={Python} alt="Python" className="tech-icon-images" />
        <div className="tech-icons-text">Python</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <img src={Unity} alt="Unity Engine" className="tech-icon-images" />
        <div className="tech-icons-text">Unity</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <img src={Blender} alt="Blender" className="tech-icon-images" />
        <div className="tech-icons-text">Blender</div>
      </Col>
    </Row>
  );
}

export default Techstack;
