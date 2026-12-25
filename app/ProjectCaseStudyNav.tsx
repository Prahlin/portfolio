"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";

import {
  ProjectCtaTextSnippet,
  caseStudyLinks,
} from "./ProjectCarouselButton";

function getProjectPageHref(href: string | undefined) {
  if (!href) {
    return "#";
  }

  return href.startsWith("#") ? `/${href}` : href;
}

export function ProjectCaseStudyNav({
  currentProjectId,
}: {
  currentProjectId: string;
}) {
  const currentIndex = caseStudyLinks.findIndex(
    (project) => project.caseStudyId === currentProjectId,
  );

  if (currentIndex === -1 || caseStudyLinks.length < 2) {
    return null;
  }

  const previousProject =
    caseStudyLinks[(currentIndex + 1) % caseStudyLinks.length];
  const nextIndex = (currentIndex - 1 + caseStudyLinks.length) % caseStudyLinks.length;
  const nextProject = caseStudyLinks[nextIndex];
  const previousContent = (
    <>
      <ArrowLeft aria-hidden />
      <ProjectCtaTextSnippet
        caseStudyId={previousProject.caseStudyId}
        className="project-case-study-nav-project-label"
      />
    </>
  );
  const nextContent = (
    <>
      <ProjectCtaTextSnippet
        caseStudyId={nextProject.caseStudyId}
        className="project-case-study-nav-project-label"
      />
      <ArrowRight aria-hidden />
    </>
  );

  return (
    <nav
      aria-label="Browse adjacent case studies"
      className="project-case-study-nav"
    >
      {!previousProject.href ? (
        <span
          aria-disabled="true"
          className="project-case-study-nav-link is-previous is-disabled"
        >
          {previousContent}
        </span>
      ) : (
        <a
          aria-label={`Open previous case study: ${previousProject.name}`}
          className="project-case-study-nav-link is-previous"
          href={getProjectPageHref(previousProject.href)}
        >
          {previousContent}
        </a>
      )}
      {!nextProject.href ? (
        <span
          aria-disabled="true"
          className="project-case-study-nav-link is-next is-disabled"
        >
          {nextContent}
        </span>
      ) : (
        <a
          aria-label={`Open next case study: ${nextProject.name}`}
          className="project-case-study-nav-link is-next"
          href={getProjectPageHref(nextProject.href)}
        >
          {nextContent}
        </a>
      )}
    </nav>
  );
}
