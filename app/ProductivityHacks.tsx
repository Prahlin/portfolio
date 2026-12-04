import type { CSSProperties } from "react";
import {
  Gauge,
  Keyboard,
  PanelsTopLeft,
  Settings2,
  Workflow,
  type LucideIcon,
} from "lucide-react";

type ProductivityHack = {
  gradient: readonly [string, string, string];
  icon: LucideIcon;
  items: readonly string[];
  title: string;
};

type HackStyle = CSSProperties & {
  "--hack-color-core": string;
  "--hack-color-edge": string;
  "--hack-color-mid": string;
};

const productivityHacks: readonly ProductivityHack[] = [
  {
    gradient: ["#dd4bfd", "#7a1fdd", "#6816ce"],
    icon: Keyboard,
    items: [
      "Cmd + S = Crop & Save",
      "Cmd + Shift + S = Print Screen",
      "Cmd + 1 = Read Repo",
      "Cmd + 2 = Commit Message",
      "Cmd + 3 = Generate Worklog",
    ],
    title: "Shortcuts",
  },
  {
    gradient: ["#ffd102", "#e8aa01", "#cb7d00"],
    icon: Workflow,
    items: [
      "GitHub Actions Automatically updates and deploys GitHub Repo Changes",
      "MCPs allow for diff inspection, code changes, and on-the-go commit pushing",
      "Initialization Scripts automate repository snapshots, validation checks, and more.",
    ],
    title: "Automation",
  },
  {
    gradient: ["#01abfd", "#0071f3", "#024dd0"],
    icon: PanelsTopLeft,
    items: [
      "Multiple VS Code sessions ensure that multiple projects are worked on in tandem.",
      "Multiple AI Bots ensure that multiple apps are worked on concurrently",
      "Multiple Monitors eliminate the occurrence of workspace clutter.",
    ],
    title: "Multi-",
  },
  {
    gradient: ["#ff9a24", "#ed5d07", "#cc330f"],
    icon: Settings2,
    items: [
      "Project snapshots restore repository context at the start of every session.",
      "Structured worklogs preserve decisions, validation, and follow-up context.",
      "Commit hooks and naming conventions keep repository history consistent.",
    ],
    title: "System",
  },
  {
    gradient: ["#33f150", "#099341", "#026946"],
    icon: Gauge,
    items: [
      "TypeScript checks catch structural issues before build and release.",
      "Desktop, tablet, and phone previews expose responsive layout problems.",
      "Cache resets and browser measurements separate stale output from source defects.",
    ],
    title: "Tuning",
  },
] as const;

const productivityHackKeywords = [
  "GitHub Actions",
  "MCPs",
  "Initialization Scripts",
] as const;

function renderHighlightedHackText(text: string) {
  const [shortcut, action] = text.split(" = ");

  if (action) {
    return (
      <>
        <strong>{shortcut}</strong>
        {" = "}
        {action}
      </>
    );
  }

  const keywordPattern = new RegExp(
    `(${productivityHackKeywords.join("|")})`,
    "g",
  );

  return text.split(keywordPattern).map((part, index) =>
    productivityHackKeywords.includes(
      part as (typeof productivityHackKeywords)[number],
    ) ? (
      <strong key={`${part}-${index}`}>{part}</strong>
    ) : (
      part
    ),
  );
}

export function ProductivityHacks() {
  return (
    <section className="productivity-hacks-section" id="productivity-hacks">
      <div className="site-shell">
        <div className="aboutdev-section-head productivity-hacks-head">
          <div>
            <p className="aboutdev-eyebrow">Tools, Systems &amp; Shortcuts</p>
            <h2>Productivity Hacks</h2>
          </div>
          <p>
            Small, repeatable systems that keep parallel projects moving and
            routine work out of the way.
          </p>
        </div>

        <div className="productivity-hacks-card-grid">
          {productivityHacks.map((hack, index) => {
            const Icon = hack.icon;
            const style: HackStyle = {
              "--hack-color-core": hack.gradient[0],
              "--hack-color-mid": hack.gradient[1],
              "--hack-color-edge": hack.gradient[2],
            };

            return (
              <article
                className="productivity-hacks-list-card"
                data-hack-index={String(index + 1).padStart(2, "0")}
                key={hack.title}
                style={style}
              >
                <div className="productivity-hacks-card-heading">
                  <Icon aria-hidden="true" strokeWidth={1.8} />
                </div>
                <h3>{hack.title}</h3>
                {hack.items.length > 0 ? (
                  <ul>
                    {hack.items.map((item) => (
                      <li key={item}>{renderHighlightedHackText(item)}</li>
                    ))}
                  </ul>
                ) : null}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
