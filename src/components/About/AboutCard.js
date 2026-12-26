import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hello World! I’m <span className="highlight">Simon Skvara (Šimon Škvára)</span>{" "}
            from <span className="highlight">Prague, Czech Republic</span>.
            <br />
            I’m currently working as a{" "}
            <span className="highlight">Game Programmer</span> at{" "}
            <span className="highlight">Torpor Games</span> based in <span className="highlight">Berlin, Germany</span>.
            <br />
            <br />
            Outside of coding, I love engaging in activities that keep me
            creative and inspired:
          </p>

          <ul>
            <li className="about-activity">
              <ImPointRight /> Playing Games
            </li>
            <li className="about-activity">
              <ImPointRight /> Reading books (scifi, fantasy, political) and Kindle modding
            </li>
            <li className="about-activity">
              <ImPointRight /> Listening to music and collecting vinyls
            </li>
            <li className="about-activity">
              <ImPointRight /> 3D modelling from time to time
            </li>
          </ul>

          <p style={{ color: "var(--chromium-green)" }}>
            "I know that I know nothing."{" "}
          </p>
          <footer className="blockquote-footer">Socrates</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
