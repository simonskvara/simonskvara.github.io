import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import {
  AiFillGithub,
} from "react-icons/ai";
import { 
  FaLinkedinIn,
  FaItchIo
} from "react-icons/fa";

function Footer() {
  let date = new Date();
  let year = date.getFullYear();
  return (
    <Container fluid className="footer">
      <Row>
        <Col md="4" className="footer-copywright">
          <h3>Hello there</h3>
        </Col>
        <Col md="4" className="footer-copywright">
          <h3>Copyright © {year} SS</h3>
        </Col>
        <Col md="4" className="footer-body">
          <ul className="footer-icons">
            <li className="social-icons">
              <a
                href="https://gamaranger.itch.io/"
                style={{ color: "white" }}
                target="_blank" 
                rel="noopener noreferrer">
                <FaItchIo />
              </a>
            </li>
            <li className="social-icons">
              <a
                href="https://github.com/simonskvara"
                style={{ color: "white" }}
                target="_blank" 
                rel="noopener noreferrer">
                <AiFillGithub />
              </a>
            </li>
            <li className="social-icons">
              <a
                href="https://www.linkedin.com/in/simon-skvara"
                style={{ color: "white" }}
                target="_blank" 
                rel="noopener noreferrer">
                <FaLinkedinIn />
              </a>
            </li>
          </ul>
        </Col>
      </Row>
    </Container>
  );
}

export default Footer;
