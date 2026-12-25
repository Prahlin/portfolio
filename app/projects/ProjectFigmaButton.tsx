export function ProjectFigmaButton({
  href,
  project,
}: {
  href: string;
  project: string;
}) {
  return (
    <a
      aria-label={`Open ${project} Figma file`}
      className="button button-primary project-figma-button"
      href={href}
      rel="noreferrer"
      target="_blank"
    >
      <img
        alt=""
        aria-hidden="true"
        className="project-figma-icon-mark"
        src="/images/figma-logo-official.svg"
      />
    </a>
  );
}
