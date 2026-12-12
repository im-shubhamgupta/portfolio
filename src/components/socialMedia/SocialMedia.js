import React from "react";
import "./SocialMedia.scss";
import {socialMediaLinks} from "../../portfolio";
import {trackEvent} from "../../analytics";

// Reports which profile was clicked, e.g. "github" from "icon-button github"
const handleClick = event => {
  const link = event.target.closest("a.icon-button");
  if (link) {
    trackEvent("social_click", {platform: link.classList[1] || "unknown"});
  }
};

export default function socialMedia() {
  if (!socialMediaLinks.display) {
    return null;
  }
  return (
    <div className="social-media-div" onClick={handleClick}>
      {socialMediaLinks.github ? (
        <a
          href={socialMediaLinks.github}
          className="icon-button github"
          aria-label="GitHub profile"
          title="GitHub profile"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i className="fab fa-github" aria-hidden="true"></i>
          <span></span>
        </a>
      ) : null}

      {socialMediaLinks.linkedin ? (
        <a
          href={socialMediaLinks.linkedin}
          className="icon-button linkedin"
          aria-label="LinkedIn profile"
          title="LinkedIn profile"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i className="fab fa-linkedin-in" aria-hidden="true"></i>
          <span></span>
        </a>
      ) : null}

      {socialMediaLinks.gmail ? (
        <a
          href={`mailto:${socialMediaLinks.gmail}`}
          className="icon-button google"
          aria-label="Send an email"
          title="Send an email"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i className="fas fa-envelope" aria-hidden="true"></i>
          <span></span>
        </a>
      ) : null}

      {socialMediaLinks.gitlab ? (
        <a
          href={socialMediaLinks.gitlab}
          className="icon-button gitlab"
          aria-label="GitLab profile"
          title="GitLab profile"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i className="fab fa-gitlab" aria-hidden="true"></i>
          <span></span>
        </a>
      ) : null}

      {socialMediaLinks.facebook ? (
        <a
          href={socialMediaLinks.facebook}
          className="icon-button facebook"
          aria-label="Facebook profile"
          title="Facebook profile"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i className="fab fa-facebook-f" aria-hidden="true"></i>
          <span></span>
        </a>
      ) : null}

      {socialMediaLinks.instagram ? (
        <a
          href={socialMediaLinks.instagram}
          className="icon-button instagram"
          aria-label="Instagram profile"
          title="Instagram profile"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i className="fab fa-instagram" aria-hidden="true"></i>
          <span></span>
        </a>
      ) : null}

      {socialMediaLinks.twitter ? (
        <a
          href={socialMediaLinks.twitter}
          className="icon-button twitter"
          aria-label="Twitter profile"
          title="Twitter profile"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i className="fab fa-twitter" aria-hidden="true"></i>
          <span></span>
        </a>
      ) : null}

      {socialMediaLinks.medium ? (
        <a
          href={socialMediaLinks.medium}
          className="icon-button medium"
          aria-label="Medium blog"
          title="Medium blog"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i className="fab fa-medium" aria-hidden="true"></i>
          <span></span>
        </a>
      ) : null}

      {socialMediaLinks.stackoverflow ? (
        <a
          href={socialMediaLinks.stackoverflow}
          className="icon-button stack-overflow"
          aria-label="Stack Overflow profile"
          title="Stack Overflow profile"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i className="fab fa-stack-overflow" aria-hidden="true"></i>
          <span></span>
        </a>
      ) : null}

      {socialMediaLinks.kaggle ? (
        <a
          href={socialMediaLinks.kaggle}
          className="icon-button kaggle"
          aria-label="Kaggle profile"
          title="Kaggle profile"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i className="fab fa-kaggle" aria-hidden="true"></i>
          <span></span>
        </a>
      ) : null}
    </div>
  );
}
