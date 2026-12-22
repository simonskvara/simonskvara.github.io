import React from "react";
import { Col, Row } from "react-bootstrap";
import vsCode from "../../Assets/TechIcons/vscode.svg";
import rider from "../../Assets/TechIcons/rider.svg";
import vs from "../../Assets/TechIcons/visualstudio.svg";
import claude from "../../Assets/TechIcons/claude.svg";
import miro from "../../Assets/TechIcons/miro.svg";

function Toolstack() {
  return (
    <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
      <Col xs={4} md={2} className="tech-icons ">
        <img src={vsCode} alt="VS Code" className="tech-icon-images" />
        <div className="tech-icons-text">VS Code</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons ">
        <img src={vs} alt="Visual Studio" className="tech-icon-images" />
        <div className="tech-icons-text">Visual Studio</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons ">
        <img src={rider} alt="JetBrains Rider" className="tech-icon-images" />
        <div className="tech-icons-text">JetBrains Rider</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons ">
        <img src={miro} alt="Miro" className="tech-icon-images" />
        <div className="tech-icons-text">Miro</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons ">
        <img src={claude} alt="Claude" className="tech-icon-images" />
        <div className="tech-icons-text">Claude</div>
      </Col>
    </Row>
  );
}

export default Toolstack;
