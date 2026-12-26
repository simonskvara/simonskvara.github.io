import React from "react";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import { BsGithub } from "react-icons/bs";
import { FaItchIo, FaSteam } from "react-icons/fa";

function ProjectCards(props) {
  // Each button only shows up if its link is provided
  const links = [
    { label: "GitHub", href: props.ghLink, Icon: BsGithub },
    { label: "Steam", href: props.steamLink, Icon: FaSteam },
    { label: "itch.io", href: props.itchLink, Icon: FaItchIo },
  ].filter((link) => link.href);

  return (
    <Card className="project-card-view">
      <Card.Img variant="top" src={props.imgPath} alt="card-img" />
      <Card.Body>
        <Card.Title>{props.title}</Card.Title>
        <Card.Text style={{ textAlign: "justify" }}>
          {props.description}
        </Card.Text>
        {links.length > 0 && (
          <div className="d-flex flex-wrap justify-content-center gap-2">
            {links.map(({ label, href, Icon }) => (
              <Button
                key={label}
                variant="primary"
                href={href}
                target="_blank"
                rel="noreferrer"
              >
                <Icon /> &nbsp;
                {label}
              </Button>
            ))}
          </div>
        )}
      </Card.Body>
    </Card>
  );
}
export default ProjectCards;
