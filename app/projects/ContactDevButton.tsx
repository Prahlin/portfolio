import { ArrowRight, Mail } from "lucide-react";

export function ContactDevButton({ placement }: { placement: "hero" | "closing" }) {
  return (
    <a
      className="button button-primary project-contact-button"
      href="mailto:martin@prahlproductions.com"
      rel={placement === "hero" ? "noreferrer" : undefined}
      target={placement === "hero" ? "_blank" : undefined}
    >
      <span className="project-contact-icon-mark" aria-hidden="true">
        <Mail className="project-contact-icon-stroke" size={36} />
        <Mail className="project-contact-icon-fill" size={36} />
      </span>
      <span
        className="resume-label-text project-contact-label-text"
        data-text="Contact Dev"
      >
        Contact Dev
      </span>
      {placement === "closing" && <ArrowRight aria-hidden size={18} />}
    </a>
  );
}
