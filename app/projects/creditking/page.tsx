import type { Metadata } from "next";
import Image from "next/image";
import { LandingNavFrame } from "../../LandingNavFrame";
import { MainNavBar, SectionHeading } from "../../PortfolioSections";
import { ProjectCaseStudyNav } from "../../ProjectCaseStudyNav";
import { ContactDevButton } from "../ContactDevButton";
import { ProjectFigmaButton } from "../ProjectFigmaButton";
import { InteractiveDemo } from "./InteractiveDemo";
import { ProductFlowTemplate } from "./ProductFlowTemplate";
import styles from "./template.module.css";

export const metadata: Metadata = {
  title: "CreditKing | Mobile UI/UX Case Study",
  robots: { index: false },
};

const designTags = [
  "Figma",
  "Auto Layouts",
  "Variants",
  "Photoshop",
  "Components",
  "Prototyping",
  "Design Systems",
  "Typography",
  "Visual Hierarchy",
  "Motion Design",
];

const navigation = [
  { href: "/", isBrand: true, label: "Prahl.dev" },
  { isSpacer: true, label: "" },
  { href: "#overview", label: "Overview" },
  { href: "#interactive-demo", label: "Demo" },
  { href: "#scope", label: "Principles" },
  { href: "#product-flow", label: "UI / UX" },
  { href: "#contact", label: "Contact" },
];

function Hero() {
  return (
    <section className="project-hero" id="top">
      <div className="site-shell">
        <ProjectCaseStudyNav currentProjectId="credit-king" />
        <div className="project-hero-grid">
          <div className="project-hero-copy">
            <h1>CreditKing</h1>
            <p className="project-hero-text">
              CreditKing is a mobile finance UI/UX concept with animated
              sign-in and a dashboard to compare credit scores, track
              spending, review account activity, and explore sample card and
              loan offers.
            </p>
            <div className="project-meta-row" aria-label="Design tools and techniques">
              {designTags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <div className="hero-actions project-actions">
              <div
                aria-label="Project source links"
                className="project-source-actions project-source-actions-icon-only"
              >
                <ProjectFigmaButton
                  href="https://www.figma.com/design/KxUGIN1st50EpbZy9zQdaZ/CreditKing?node-id=0-1"
                  project="CreditKing"
                />
              </div>
              <ContactDevButton placement="hero" />
            </div>
          </div>
          <div className="av-showcase">
            <div className={`av-device av-device-confirm ${styles.phone}`}>
              <div className={styles.screen}>
                <Image
                  alt="CreditKing home dashboard"
                  fill
                  sizes="184px"
                  src="/images/credit-king/screens/dashboard-home-screen@4x.png"
                />
              </div>
            </div>
            <div className={`av-device av-device-main ${styles.phone}`}>
              <div className={styles.screen}>
                <Image
                  alt="CreditKing login screen"
                  fill
                  priority
                  sizes="260px"
                  src="/images/credit-king/screens/log-in-screen@4x.png"
                />
              </div>
            </div>
            <div className={`av-device av-device-browse ${styles.phone}`}>
              <div className={styles.screen}>
                <Image
                  alt="CreditKing rewards screen"
                  fill
                  sizes="184px"
                  src="/images/credit-king/screens/rewards-screen@4x.png"
                />
              </div>
            </div>
            <div className="av-showcase-proof-row" aria-hidden>
              <div className={`av-showcase-proof ${styles.proof}`} />
              <div className={`av-showcase-proof ${styles.proof}`} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const overviewScreens = [
  { name: "Log in", file: "log-in-screen@4x.png" },
  { name: "Loading in", file: "loading-in-screen@4x.png" },
  { name: "Spending", file: "ck-spending-viewport.png" },
  { name: "Accounts", file: "accounts-screen@4x.png" },
  { name: "Stats", file: "ck-stats-viewport.png" },
];

function Overview() {
  return (
    <section id="overview">
      <div className="site-shell project-section-grid overview-section-grid">
        <div className="overview-heading-slot">
          <SectionHeading title="Overview" />
        </div>
        <div className="overview-play-store-strip">
          <figure className="overview-play-store-shot overview-play-store-shot-feature-hd">
            <Image
              alt="CreditKing UI/UX design cover featuring the login screen, custom icons, original logo, and more than ten interactive screens"
              fill
              sizes="(max-width: 980px) 100vw, 760px"
              src="/images/credit-king/overview.png"
            />
          </figure>
        </div>
        <div className="project-copy-panel overview-copy-panel">
          <p>
            CreditKing is a mobile finance UI/UX concept that helps users
            understand their credit and spending at a glance. An animated
            sign-in leads to a dashboard that puts TransUnion and Equifax
            scores side by side, with a snapshot of monthly spending below.
          </p>
          <p>
            From there, users can explore their debt, review account activity,
            and compare sample credit card and loan offers. I used custom icons,
            consistent colors, and a clear visual hierarchy to make it easy to
            move from a quick overview to the details behind each figure.
          </p>
        </div>
        <div className={`overview-play-store-supporting-row overview-promo-strip ${styles.overviewScreens}`}>
          {overviewScreens.map(({ name, file }) => (
            <figure className="overview-play-store-shot overview-play-store-shot-supporting" key={file}>
              <Image
                alt={`CreditKing ${name} screen`}
                height={2704}
                sizes="(max-width: 720px) 140px, 230px"
                src={`/images/credit-king/screens/${file}`}
                width={1216}
              />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

const designPrinciples = [
  {
    title: "Visual Hierarchy",
    copy: "Bold figures and clear section headings bring credit scores and monthly spending to the foreground, with supporting details just below.",
  },
  {
    title: "Side-by-Side Comparison",
    copy: "TransUnion and Equifax scores share the same scale and layout, making it easy to compare both scores at a glance.",
  },
  {
    title: "Consistent Navigation",
    copy: "Top tabs organize financial categories, while a fixed bottom bar keeps Home, Activity, News, Rewards, and Stats within reach.",
  },
  {
    title: "Color & Contrast",
    copy: "Deep blue accents highlight active tabs and primary actions, while light backgrounds keep charts and account details easy to read.",
  },
  {
    title: "Motion & Feedback",
    copy: "An animated sign-in and a loading indicator show users when the app is processing their request and preparing the dashboard.",
  },
];

export default function CreditKingCaseStudy() {
  return (
    <main className="project-page credit-king-case">
      <LandingNavFrame>
        <div className="site-shell">
          <MainNavBar ariaLabel="CreditKing case study navigation" items={navigation} />
        </div>
      </LandingNavFrame>

      <Hero />
      <Overview />

      <section id="interactive-demo">
        <div className="site-shell interactive-demo-layout">
          <SectionHeading title="Interactive Demo" />
          <div className="interactive-demo-content">
            <InteractiveDemo />
          </div>
        </div>
      </section>

      <section id="scope">
        <div className="site-shell">
          <SectionHeading kicker="Scope" title="Design Principles" />
          <div className="project-card-grid ownership-grid">
            {designPrinciples.map(({ title, copy }) => (
              <article className="project-card" key={title}>
                <span>{title}</span>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="product-flow">
        <div className="site-shell">
          <ProductFlowTemplate />
        </div>
      </section>

      <section id="contact">
        <div className="site-shell closing-panel">
          <h2>Contact</h2>
          <div className="closing-actions">
            <div className={styles.action} aria-hidden />
            <ContactDevButton placement="closing" />
          </div>
        </div>
      </section>
    </main>
  );
}
