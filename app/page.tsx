import Image from "next/image";
import type { CSSProperties } from "react";
import {
  siAndroidstudio,
  siExpo,
  siGradle,
  siHtml5,
  siJavascript,
  siJetpackcompose,
  siKotlin,
  siNextdotjs,
  siNodedotjs,
  siPaypal,
  siPostman,
  siReact,
  siStripe,
  siSvg,
  siSwift,
  siTailwindcss,
  siTypescript,
  siVercel,
  type SimpleIcon,
} from "simple-icons";
import {
  Activity,
  Apple,
  Braces,
  CodeXml,
  CreditCard,
  Database,
  Mail,
  MailCheck,
  MonitorSmartphone,
  Palette,
  Play,
  ShieldCheck,
  Smartphone,
  Store,
  Triangle,
  type LucideIcon,
  Usb,
  Waves,
} from "lucide-react";
import { HeroLede } from "./HeroLede";
import { CoreBeliefsOrbit } from "./CoreBeliefsOrbit";
import { LandingNavFrame } from "./LandingNavFrame";
import { ProductivityHacks } from "./ProductivityHacks";
import { ProjectCarouselButton } from "./ProjectCarouselButton";
import { WorkflowViewportFocus } from "./WorkflowViewportFocus";
import { WorkflowImageSelector } from "./WorkflowImageSelector";
import {
  FeaturedCaseStudies,
  MainNavBar,
  SectionHeading,
} from "./PortfolioSections";
import { ProofStats } from "./ProofStats";
import {
  UiUxDecisionShowcase,
  type UiUxDecision,
} from "./UiUxDecisionShowcase";

function StackTerm({
  icon,
  imageAlt,
  imageSrc,
  iconStroke,
  label,
  postmark = false,
  symbol: Symbol,
  symbolLabel,
}: {
  icon?: SimpleIcon;
  imageAlt?: string;
  imageSrc?: string;
  iconStroke?: string;
  label: string;
  postmark?: boolean;
  symbol?: LucideIcon;
  symbolLabel?: string;
}) {
  const iconColor =
    icon?.title === "Gradle"
      ? "#9fd7dc"
      : icon?.title === "PayPal"
        ? "#35bdf2"
      : icon?.hex === "000000" || icon?.hex === "1C2024"
      ? "#f3fff7"
      : icon
        ? `#${icon.hex}`
        : undefined;

  return (
    <li>
      {imageSrc ? (
        <Image
          alt={imageAlt ?? ""}
          className="capability-brand-mark"
          height={24}
          src={imageSrc}
          width={24}
        />
      ) : postmark ? (
        <svg
          aria-label="Postmark logo"
          className="capability-brand-mark"
          role="img"
          viewBox="0 0 30 30"
        >
          <path
            clipRule="evenodd"
            d="M30 27.422v1.406A1.172 1.172 0 0 0 28.828 30h-1.406a1.172 1.172 0 0 0-2.344 0h-1.406a1.172 1.172 0 0 0-2.344 0h-1.406a1.172 1.172 0 0 0-2.344 0h-1.406a1.172 1.172 0 0 0-2.344 0h-1.406a1.172 1.172 0 0 0-2.344 0H8.672a1.172 1.172 0 0 0-2.344 0H4.922a1.172 1.172 0 0 0-2.344 0H1.172A1.172 1.172 0 0 0 0 28.828v-1.406a1.172 1.172 0 0 0 0-2.344v-1.406a1.172 1.172 0 0 0 0-2.344v-1.406a1.172 1.172 0 0 0 0-2.344v-1.406a1.172 1.172 0 0 0 0-2.344v-1.406a1.172 1.172 0 0 0 0-2.344V8.672a1.172 1.172 0 0 0 0-2.344V4.922a1.172 1.172 0 0 0 0-2.344V1.172A1.172 1.172 0 0 0 1.172 0h1.406a1.172 1.172 0 0 0 2.344 0h1.406a1.172 1.172 0 0 0 2.344 0h1.406a1.172 1.172 0 0 0 2.344 0h1.406a1.172 1.172 0 0 0 2.344 0h1.406a1.172 1.172 0 0 0 2.344 0h1.406a1.172 1.172 0 0 0 2.344 0h1.406a1.172 1.172 0 0 0 2.344 0h1.406A1.172 1.172 0 0 0 30 1.172v1.406a1.172 1.172 0 0 0 0 2.344v1.406a1.172 1.172 0 0 0 0 2.344v1.406a1.172 1.172 0 0 0 0 2.344v1.406a1.172 1.172 0 0 0 0 2.344v1.406a1.172 1.172 0 0 0 0 2.344v1.406a1.172 1.172 0 0 0 0 2.344v1.406a1.172 1.172 0 0 0 0 2.344Z"
            fill="#ffde00"
            fillRule="evenodd"
          />
          <path
            d="M8.703 21.38h.935c.481 0 .784-.31.784-.8V9.628c0-.49-.303-.8-.784-.8h-.935V6.4h6.775C19.118 6.4 22 8.286 22 11.876c0 3.616-2.882 5.501-6.522 5.501h-2.326v3.203c0 .49.304.8.81.8h1.895v2.454H8.703V21.38Zm6.573-6.534c2.401 0 3.792-1.033 3.792-2.918 0-1.938-1.39-2.919-3.792-2.919h-2.124v5.863h2.124v-.026Z"
            fill="#000"
          />
        </svg>
      ) : Symbol ? (
        <Symbol
          aria-label={symbolLabel ?? `${label} symbol`}
          className="capability-brand-mark"
          role="img"
        />
      ) : icon ? (
        <svg
          aria-label={`${icon.title} logo`}
          className="capability-brand-mark"
          role="img"
          style={{ color: iconColor }}
          viewBox={iconStroke ? "-1 -1 26 26" : "0 0 24 24"}
        >
          <path
            d={icon.path}
            fill="currentColor"
            paintOrder={iconStroke ? "stroke fill" : undefined}
            stroke={iconStroke}
            strokeLinejoin={iconStroke ? "round" : undefined}
            strokeWidth={iconStroke ? 1.1 : undefined}
          />
        </svg>
      ) : (
        <span className="capability-brand-spacer" aria-hidden="true" />
      )}
      <span>{label}</span>
    </li>
  );
}

const stackChips = [
  "React Native",
  "Tailwind CSS",
  "TypeScript",
  "Expo",
  "Node.js",
  "Kotlin",
  "Next.js",
  "Compose",
  "REST APIs",
];

const proofStats = [
  {
    label: "Full-Stack Mastery",
    value: "3yrs",
  },
  { label: "Quality GitHub Commits", value: "933" },
  { label: "Real-Time Project Worklogs", value: "172" },
  { label: "Shipped Mob/Web Products", value: "4" },
];

const uiUxDecisions: readonly UiUxDecision[] = [
  {
    description: "Bold.\nDaring.\nWOW\nBefore The\nFirst Tap.",
    detailScreenshots: {
      2: {
        deviceDescription:
          "Wow-inducing\nimpressions before\nnavigation even begins.",
        deviceVariant: "tablet",
        headline: "Sleek.\nPolished.\nNEVER\nLast-Year's\nLook.",
        projectHref: "/projects/cinerific",
        projectLabel: "CINERIFIC",
        screenshotAlt: "Cinerific app landscape tablet preview",
        screenshotSrc: "/images/cinerific-hero-tablet-tab-s7-uniform.png",
      },
      3: {
        deviceDescription:
          "Visual Hierarchy\nintentionally guides\nusers' eyes to desired\nsegments of the screen.",
        deviceVariant: "phone-android",
        headline: "Focused.\nPrecise.\nALWAYS\nDirecting\nThe Eye.",
        projectHref: "/projects/alla-vostra",
        projectLabel: "ALLA VOSTRA",
        screenshotAlt: "Alla Vostra startup screen",
        screenshotSrc: "/images/startup_screen_small.png",
      },
    },
    deviceDescription: "Minimalism eliminates\nimproper, cluttery\nmess.",
    deviceVariant: "tablet",
    number: "01",
    noodle: [
      [390, 145],
      [406, 145],
      [426, 165],
      [452, 165],
    ],
    projectHref: "/projects/cinerific",
    projectLabel: "CINERIFIC",
    screenshotAlt: "Cinerific app landscape tablet preview",
    screenshotSrc: "/images/cinerific-hero-tablet-tab-s7-uniform.png",
    side: "left",
    title: "Modern",
  },
  {
    description: "Intuitive.\nClear.\nEASY\nTo-Grasp.",
    detailScreenshots: {
      2: {
        deviceDescription:
          "Affordance\nindicates that\ninteractive elements\nare instantly actionable.",
        deviceAspect: "tall",
        headline: "Visible.\n'Get'-able.\nBUILT\nFor Action.",
        screenshotAlt: "Alla Vostra large home screen",
        screenshotSrc: "/images/home_screen_large.png",
      },
      3: {
        deviceDescription:
          "User feedback\nquickly expresses\nthe exact outcomes\nresulting from their input.",
        headline: "Reactive.\nTelling.\nTRULY\nMindful.",
        screenshotAlt: "Alla Vostra order confirmation screen",
        screenshotSrc: "/images/confirmed_overlay_small.png",
      },
    },
    deviceDescription:
      "Simple interfaces\nguarantee that\nusers aren't\ntoo bom-\nbarded.",
    deviceVariant: "phone-android",
    number: "02",
    noodle: [
      [390, 325],
      [414, 325],
      [430, 337],
      [452, 337],
    ],
    projectHref: "/projects/alla-vostra",
    projectLabel: "ALLA VOSTRA",
    screenshotAlt: "Alla Vostra Piccola product screen",
    screenshotSrc: "/images/products_overlay_piccola_small.png",
    side: "left",
    title: "User-friendly",
  },
  {
    description: "Instant.\nSmooth.\nSAFELY\nSatisfying.",
    detailScreenshots: {
      2: {
        deviceDescription:
          "Flexible Layouts\nensure interfaces adapt\nbetween orientations/device types.",
        headline: "Adaptive.\nFlexible.\nREADY\nFor Every Screen.",
        screenshotAlt: "Alla Vostra browse grazingboards tutorial screen",
        screenshotSrc:
          "/images/alla-vostra/tutorial/tutorial_screen_small_step_01.png",
      },
      3: {
        deviceDescription:
          "Fluid Animations\nkeeps the user experience\nflowing - effortlessly like water",
        headline: "Fluid.\nEffortless.\nALWAYS\nFlowing Like Water.",
        screenshotAlt: "Alla Vostra order confirmation screen",
        screenshotSrc: "/images/confirmed_overlay_small.png",
      },
    },
    deviceDescription:
      "Seamless Transitions\nensure smooth blending\nbetween mobile device screens\nand desktop/laptop browser windows.",
    deviceVariant: "phone-android",
    number: "03",
    noodle: [
      [390, 505],
      [410, 505],
      [428, 493],
      [452, 493],
    ],
    projectHref: "/projects/alla-vostra",
    projectLabel: "ALLA VOSTRA",
    screenshotAlt: "Alla Vostra browse grazingboards tutorial screen",
    screenshotSrc:
      "/images/alla-vostra/tutorial/tutorial_screen_small_step_01.png",
    side: "left",
    title: "Responsive",
  },
  {
    description: "Sound.\nSensible.\nALWAYS\nCongruent.",
    detailScreenshots: {
      2: {
        deviceDescription:
          "so that user dont need\nto jump through big hoops\njust to use the app or website",
        headline: "Unified.\nCohesive.\nSIMPLY\nDigestible.",
        screenshotAlt: "Alla Vostra products screen",
        screenshotSrc: "/images/products_screen_small.png",
      },
      3: {
        deviceDescription:
          "so that user dont need\nto jump through big hoops\njust to use the app or website",
        headline: "Familiar.\nSafe.\nNEVER\nConfusing.",
        screenshotAlt: "Alla Vostra products screen",
        screenshotSrc: "/images/products_screen_small.png",
      },
    },
    deviceDescription:
      "so that user dont need\nto jump through big hoops\njust to use the app or website",
    deviceTitle: "Logical Structure",
    deviceVariant: "phone-android",
    number: "04",
    noodle: [
      [844, 145],
      [774, 145],
      [754, 165],
      [728, 165],
    ],
    projectHref: "/projects/alla-vostra",
    projectLabel: "ALLA VOSTRA",
    screenshotAlt: "Alla Vostra products screen",
    screenshotSrc: "/images/products_screen_small.png",
    side: "right",
    title: "Cohesive",
  },
  {
    description: "X-Form.\nX-Device.\nALWAYS\nAdaptable.",
    detailScreenshots: {
      2: {
        headline: "Modular.\nScalable.\nREADILY\nRe-combinable.",
      },
      3: {
        headline: "Dynamic.\nMoving.\nMADE\nFor Change.",
      },
    },
    deviceDescription:
      'Stylish image generation without the "cookie-cutter" feel of AI.',
    deviceTitle: "AI GENERATIVE",
    deviceVariant: "phone-android",
    number: "05",
    noodle: [
      [826, 325],
      [766, 325],
      [750, 337],
      [728, 337],
    ],
    projectHref: "/projects/alla-vostra",
    projectLabel: "ALLA VOSTRA",
    side: "right",
    title: "Reusable",
  },
];

const resumeButtonColor = "#fff";
const linkedInButtonColor = "#2867B2";
const githubButtonTextColor = "#f3fff7";

function LinkedInMark() {
  return (
    <svg
      aria-hidden
      className="linkedin-icon-mark"
      height="32.4"
      viewBox="0 0 24 24"
      width="32.4"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g transform="translate(-2.76 -2.76) scale(1.23)">
        <rect
          fill="#f3fff7"
          height="18"
          rx="3"
          stroke="#000"
          strokeWidth="1.35"
          width="18"
          x="3"
          y="3"
        />
        <circle
          cx="8.1"
          cy="8.15"
          fill={linkedInButtonColor}
          r="1.45"
          stroke="#000"
          strokeWidth="0.35"
        />
        <rect
          fill={linkedInButtonColor}
          height="7.2"
          rx="0.45"
          stroke="#000"
          strokeLinejoin="round"
          strokeWidth="0.35"
          width="2.45"
          x="6.88"
          y="10.75"
        />
        <path
          d="M11.1 10.75h2.35v.92c.45-.66 1.18-1.08 2.18-1.08 1.88 0 3 1.24 3 3.4v3.96h-2.46v-3.62c0-1.04-.47-1.58-1.29-1.58-.86 0-1.33.58-1.33 1.58v3.62H11.1z"
          fill={linkedInButtonColor}
          stroke="#000"
          strokeLinejoin="round"
          strokeWidth="0.35"
        />
      </g>
    </svg>
  );
}

function GitHubBracesMark() {
  return (
    <svg
      aria-hidden
      className="github-icon-mark"
      height="32.4"
      viewBox="0 0 24 24"
      width="32.4"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g transform="translate(-3.36 -3.36) scale(1.28)">
        <rect
          fill={githubButtonTextColor}
          height="18"
          rx="3"
          stroke="#000"
          strokeWidth="1.35"
          width="18"
          x="3"
          y="3"
        />
        <path
          d="M10.15 7.45h-.52c-.86 0-1.32.46-1.32 1.32v2.05c0 .72-.5 1.18-1.28 1.18.78 0 1.28.46 1.28 1.18v2.05c0 .86.46 1.32 1.32 1.32h.52"
          fill="none"
          stroke="#000"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
        />
        <path
          d="M13.85 16.55h.52c.86 0 1.32-.46 1.32-1.32v-2.05c0-.72.5-1.18 1.28-1.18-.78 0-1.28-.46-1.28-1.18V8.77c0-.86-.46-1.32-1.32-1.32h-.52"
          fill="none"
          stroke="#000"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
        />
      </g>
    </svg>
  );
}

function ResumeDownloadMark() {
  return (
    <svg
      aria-hidden
      className="download-icon-mark"
      height="32.4"
      viewBox="0 0 24 24"
      width="32.4"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g transform="translate(-2.76 -2.76) scale(1.23)">
        <rect
          fill="#05AF59"
          height="18"
          rx="3"
          stroke="#000"
          strokeWidth="1.35"
          width="18"
          x="3"
          y="3"
        />
        <g transform="translate(-1.2 -1.18) scale(1.1)">
          <path
            d="M11.1 7.05h1.8v5.03l1.65-1.65 1.27 1.27L12 15.52 8.18 11.7l1.27-1.27 1.65 1.65z"
            fill="#fff"
            stroke="#000"
            strokeLinejoin="round"
            strokeWidth="0.65"
          />
          <rect
            fill="#fff"
            height="1.45"
            rx="0.25"
            stroke="#000"
            strokeWidth="0.65"
            width="7.5"
            x="8.25"
            y="16.05"
          />
        </g>
      </g>
    </svg>
  );
}

function ProfileOrbit({ className }: { className: string }) {
  return (
    <div className={`profile-orbit ${className}`}>
      <a
        aria-label="Open About Dev page"
        className="profile-photo-link"
        href="/aboutdev"
      >
        <Image
          alt="Martin Prahl profile photo"
          src="/images/martin3.jpg"
          width={220}
          height={220}
          priority
          className="profile-photo"
        />
      </a>
      <span>Martin Prahl</span>
    </div>
  );
}

function HeroBridgeQuote({ className }: { className: string }) {
  return (
    <p className={`hero-bridge-quote ${className}`}>
      <span className="hero-quote-line-standard hero-quote-line-opening">
        <span className="hero-quote-mark hero-quote-mark-opening">&ldquo;</span>
        Everyone&apos;s got a brilliant
      </span>
      <span className="hero-quote-line-standard">
        idea; Few know how to funnel
      </span>
      <span className="hero-quote-line-standard hero-quote-line-closing">
        it into a must-have product.
        <span className="hero-quote-mark hero-quote-mark-closing">&rdquo;</span>
      </span>
      <span className="hero-quote-line-narrow hero-quote-line-opening">
        <span className="hero-quote-mark hero-quote-mark-opening">&ldquo;</span>
        Everyone&apos;s got a
      </span>
      <span className="hero-quote-line-narrow">brilliant idea; Few know</span>
      <span className="hero-quote-line-narrow">how to funnel it into a</span>
      <span className="hero-quote-line-narrow hero-quote-line-closing">
        must-have product.
        <span className="hero-quote-mark hero-quote-mark-closing">&rdquo;</span>
      </span>
    </p>
  );
}

const workstationSpecs = [
  "MacBook Pro · 16-inch · 2023",
  "Apple M3 Pro chip",
  "36GB unified memory · 512GB\u00a0SSD",
  "MacBook Air · 15-inch · 2025",
  "Apple M4 chip · 16GB unified memory · 256GB\u00a0SSD",
];

const worklogItems = [
  {
    label: "HARD WARE",
    icon: (
      <MonitorSmartphone aria-hidden stroke="url(#workspace-gradient-purple)">
        <defs>
          <linearGradient
            id="workspace-gradient-purple"
            gradientUnits="userSpaceOnUse"
            x1="0"
            y1="0"
            x2="24"
            y2="24"
          >
            <stop offset="0%" stopColor="#dd4bfd" />
            <stop offset="100%" stopColor="#7a1fdd" />
          </linearGradient>
        </defs>
      </MonitorSmartphone>
    ),
    tone: "purple",
    text: (
      <>
        <strong>Primary Workstations</strong>
        <span className="workspace-device-list">
          {workstationSpecs.map((spec, index) => (
            <span
              className={index === 3 ? "workspace-device-platform-break" : undefined}
              key={spec}
            >
              {spec}
            </span>
          ))}
        </span>
        <span className="workspace-device-secondary-group">
          <strong>Secondary Displays &amp; Peripherals</strong>
          <span className="workspace-device-list">
            <span>UPERFECT 23.8&quot; · 120Hz · 1080p</span>
            <span>Dell Inspiron 24 · 23.8&quot; · 1080p</span>
            <span className="workspace-device-platform-break">
              Plugable Hub · USB-C / USB 3.0 · 60W · 7-Port
            </span>
          </span>
        </span>
      </>
    ),
  },
  {
    label: "QA DEVS",
    icon: (
      <Smartphone aria-hidden stroke="url(#workspace-gradient-blue)">
        <defs>
          <linearGradient
            id="workspace-gradient-blue"
            gradientUnits="userSpaceOnUse"
            x1="0"
            y1="0"
            x2="24"
            y2="24"
          >
            <stop offset="0%" stopColor="#01abfd" />
            <stop offset="100%" stopColor="#0071f3" />
          </linearGradient>
        </defs>
      </Smartphone>
    ),
    tone: "blue",
    text: (
      <>
        <span className="workspace-qa-device-groups">
          <strong>Smartphones</strong>
          <span className="workspace-device-list">
            <span>Galaxy A3 · 4.5″ (Small)</span>
            <span>Galaxy S21 FE · 6.4″ (Standard)</span>
            <span>Galaxy S20 Ultra · 6.9″ (Large)</span>
            <span className="workspace-device-platform-break">
              iPhone 14 · 6.1″ (Standard)
            </span>
            <span>iPhone 12 Pro Max · 6.7″ (Large)</span>
          </span>
        </span>
        <span className="workspace-qa-device-groups">
          <strong>Tablets</strong>
          <span className="workspace-device-list">
            <span>Galaxy Tab A · 8.0″ (Small)</span>
            <span className="workspace-device-platform-break">
              iPad Air 2 · 9.7″ (Standard)
            </span>
            <span>iPad Air (5th generation) · 10.9″ (Standard)</span>
          </span>
        </span>
      </>
    ),
  },
  {
    label: "DEV / CODING",
    icon: (
      <CodeXml aria-hidden stroke="url(#workspace-gradient-green)">
        <defs>
          <linearGradient
            id="workspace-gradient-green"
            gradientUnits="userSpaceOnUse"
            x1="0"
            y1="0"
            x2="24"
            y2="24"
          >
            <stop offset="0%" stopColor="#33f150" />
            <stop offset="100%" stopColor="#099341" />
          </linearGradient>
        </defs>
      </CodeXml>
    ),
    tone: "green",
    text: (
      <>
        <strong>Development &amp; AI</strong>
        <span className="workspace-device-list">
          <span>VS Code</span>
          <span>Xcode</span>
          <span>PyCharm</span>
          <span className="workspace-device-platform-break">
            Codex · GitHub Copilot
          </span>
          <span>ChatGPT · Claude</span>
        </span>
        <span className="workspace-device-secondary-group">
          <strong>Testing &amp; Workflow</strong>
          <span className="workspace-device-list">
            <span>Expo Go · iOS Simulator</span>
            <span className="workspace-device-platform-break">GitHub</span>
            <span>Jira</span>
          </span>
        </span>
      </>
    ),
  },
  {
    label: "ART / DESIGN",
    icon: (
      <Palette aria-hidden stroke="url(#workspace-gradient-orange)">
        <defs>
          <linearGradient
            id="workspace-gradient-orange"
            gradientUnits="userSpaceOnUse"
            x1="0"
            y1="0"
            x2="24"
            y2="24"
          >
            <stop offset="0%" stopColor="#ffdf02" />
            <stop offset="100%" stopColor="#ed5d07" />
          </linearGradient>
        </defs>
      </Palette>
    ),
    tone: "orange",
    text: (
      <>
        <strong>Visual Design</strong>
        <span className="workspace-device-list">
          <span>Figma</span>
          <span>FigJam</span>
          <span>Figma Dev Mode</span>
          <span className="workspace-device-platform-break">Photoshop</span>
          <span>Illustrator</span>
        </span>
        <span className="workspace-device-secondary-group">
          <strong>Motion &amp; Media</strong>
          <span className="workspace-device-list">
            <span>Premiere Pro</span>
            <span className="workspace-device-platform-break">
              After Effects
            </span>
            <span>Media Encoder</span>
          </span>
        </span>
      </>
    ),
  },
];

const timelineItems = [
  {
    images: [
      [
        { alt: "Two engineers discussing technical work", src: "/images/aboutdev/workflow/01-discuss.jpg" },
        { alt: "Product team discussing work around a laptop", src: "/images/aboutdev/workflow/01-discuss-b.jpg" },
        { alt: "Colleagues discussing a project on a laptop", src: "/images/aboutdev/workflow/01-discuss-c.jpg" },
      ],
      [
        { alt: "Engineering team brainstorming at a whiteboard", src: "/images/aboutdev/workflow/01-brainstorm.jpg" },
        { alt: "Design team brainstorming at a whiteboard", src: "/images/aboutdev/workflow/01-brainstorm-b.jpg" },
        { alt: "Office team developing ideas at a whiteboard", src: "/images/aboutdev/workflow/01-brainstorm-c.jpg" },
      ],
      [
        { alt: "Researcher documenting technical diagrams", src: "/images/aboutdev/workflow/01-industry-research.jpg" },
        { alt: "Research team reviewing graphs on a whiteboard", src: "/images/aboutdev/workflow/01-industry-research-b.jpg" },
        { alt: "Colleagues analyzing product data on a laptop", src: "/images/aboutdev/workflow/01-industry-research-c.jpg" },
      ],
    ],
    points: ["Industry Analysis", "Benchmarks", "BG Research"],
    tone: "vision",
    title: "Research",
  },
  {
    images: [
      [
        { alt: "UX wireframes sketched beside a smartphone and keyboard", src: "/images/aboutdev/workflow/02-wireframing.jpg" },
        { alt: "Detailed interface wireframe sketched on paper", src: "/images/aboutdev/workflow/02-wireframing-b.jpg" },
        { alt: "Application interface planning on a whiteboard", src: "/images/aboutdev/workflow/02-wireframing-c.jpg" },
      ],
      [
        { alt: "Blank smartphone mockup on a notepad", src: "/images/aboutdev/workflow/02-mockups.jpg" },
        { alt: "Blank smartphone screen ready for a product mockup", src: "/images/aboutdev/workflow/02-mockups-b.jpg" },
        { alt: "Smartphone beside color swatches for interface design", src: "/images/aboutdev/workflow/02-mockups-c.jpg" },
      ],
      [
        { alt: "Developer scaffolding software at an electronics workbench", src: "/images/aboutdev/workflow/02-scaffold.jpg" },
        { alt: "Developer setting up code in a colorful workspace", src: "/images/aboutdev/workflow/02-scaffold-b.jpg" },
        { alt: "Source code forming the foundation of an application", src: "/images/aboutdev/workflow/02-scaffold-c.jpg" },
      ],
    ],
    points: ["Discuss", "Prototype", "Scaffold"],
    tone: "integrity",
    title: "Plan",
  },
  {
    images: [
      [
        { alt: "Software engineer building an application", src: "/images/aboutdev/workflow/03-build.jpg" },
        { alt: "Developer building software across multiple monitors", src: "/images/aboutdev/workflow/03-build-b.jpg" },
        { alt: "Software engineer building an application at a dual-monitor desk", src: "/images/aboutdev/workflow/03-build-c.jpg" },
      ],
      [
        { alt: "Engineer testing a mobile-connected wearable", src: "/images/aboutdev/workflow/03-testing.jpg" },
        { alt: "Development team reviewing code together", src: "/images/aboutdev/workflow/03-testing-b.jpg" },
        { alt: "Two developers checking software on a shared screen", src: "/images/aboutdev/workflow/03-testing-c.jpg" },
      ],
      [
        { alt: "Blue server rack prepared for deployment", src: "/images/aboutdev/workflow/03-deployment.jpg" },
        { alt: "Computer beside server racks during deployment", src: "/images/aboutdev/workflow/03-deployment-b.jpg" },
        { alt: "Illuminated data-center racks ready for deployment", src: "/images/aboutdev/workflow/03-deployment-c.jpg" },
      ],
    ],
    points: ["Build", "Testing", "Deployment"],
    tone: "sustainability",
    title: "Produce",
  },
  {
    images: [
      [
        { alt: "Developer reviewing source code on a laptop", src: "/images/aboutdev/workflow/04-review.jpg" },
        { alt: "Product team reviewing work around a laptop", src: "/images/aboutdev/workflow/04-review-b.jpg" },
        { alt: "Technical team reviewing a project together", src: "/images/aboutdev/workflow/04-review-c.jpg" },
      ],
      [
        { alt: "Analytics graph displayed on a laptop", src: "/images/aboutdev/workflow/04-measure.jpg" },
        { alt: "Analytics dashboard measuring product performance", src: "/images/aboutdev/workflow/04-measure-b.jpg" },
        { alt: "Real-time metrics displayed on a laptop dashboard", src: "/images/aboutdev/workflow/04-measure-c.jpg" },
      ],
      [
        { alt: "Developer learning at a multi-monitor workstation", src: "/images/aboutdev/workflow/04-learn.jpg" },
        { alt: "Developer studying an application on screen", src: "/images/aboutdev/workflow/04-learn-b.jpg" },
        { alt: "Programmer learning through hands-on coding", src: "/images/aboutdev/workflow/04-learn-c.jpg" },
      ],
    ],
    points: ["Review", "Measure", "Learn"],
    tone: "leadership",
    title: "Analyze",
  },
  {
    images: [
      [
        { alt: "Team handing off work around a shared laptop", src: "/images/aboutdev/workflow/05-handoff.jpg" },
        { alt: "Presenter handing off product knowledge to a team", src: "/images/aboutdev/workflow/05-handoff-b.jpg" },
        { alt: "Colleague explaining a product during team handoff", src: "/images/aboutdev/workflow/05-handoff-c.jpg" },
      ],
      [
        { alt: "Rocket launching as a metaphor for product release", src: "/images/aboutdev/workflow/05-launch.jpg" },
        { alt: "Rocket lifting off as a metaphor for product launch", src: "/images/aboutdev/workflow/05-launch-b.jpg" },
        { alt: "Rocket rising at night as a metaphor for release", src: "/images/aboutdev/workflow/05-launch-c.jpg" },
      ],
      [
        { alt: "IT technician maintaining systems in a server room", src: "/images/aboutdev/workflow/05-upkeep.jpg" },
        { alt: "Technician maintaining network cables in a server room", src: "/images/aboutdev/workflow/05-upkeep-b.jpg" },
        { alt: "Field engineer maintaining data-center hardware", src: "/images/aboutdev/workflow/05-upkeep-c.jpg" },
      ],
    ],
    points: ["Handoff", "Launch", "Upkeep"],
    tone: "collaboration",
    title: "Release",
  },
];

const timelineHeaderImages = [
  {
    alt: "Developer researching an app on a laptop and smartphone",
    src: "/images/aboutdev/workflow-research-strip.jpg",
  },
  {
    alt: "Developers planning an app interface on a whiteboard",
    src: "/images/aboutdev/workflow-plan-strip.jpg",
  },
  {
    alt: "Close-up of software code used to scaffold an application",
    src: "/images/aboutdev/workflow-scaffold-strip.jpg",
  },
  {
    alt: "Analytics dashboard used to study product data",
    src: "/images/aboutdev/workflow-analyze-strip.jpg",
  },
  {
    alt: "Stylish smartphone framed by colorful release lights",
    src: "/images/aboutdev/workflow-release-strip.jpg",
  },
];

type WorkflowStarPlacement = readonly [
  side: "left" | "right",
  distance: number,
  top: number,
];

const workflowStarLayouts: Record<string, readonly WorkflowStarPlacement[]> = {
  vision: [
    ["right", 4, 20], ["right", 4, 82], ["right", 15, 51],
    ["right", 26, 20], ["right", 26, 82], ["right", 39, 55],
    ["right", 14, 10], ["right", 14, 92], ["right", 39, 75],
    ["right", 36, 92], ["right", 39, 25], ["right", 20, 51],
    ["right", 31, 51], ["right", 20, 7], ["right", 20, 95],
    ["right", 31, 5], ["right", 31, 97],
  ],
  integrity: [
    ["right", 3, 18], ["right", 3, 82], ["right", 14, 52],
    ["right", 25, 18], ["right", 25, 82], ["left", 4, 50],
    ["right", 13, 9], ["right", 13, 93], ["right", 19, 100],
    ["left", 3, 10], ["left", 3, 91], ["right", 19, 48],
    ["right", 19, 2], ["left", 8, 98], ["right", 10, 99],
    ["left", 6, 27], ["left", 6, 75],
  ],
  sustainability: [
    ["left", 3, 17], ["right", 3, 83], ["left", 14, 55],
    ["right", 3, 17], ["left", 3, 83], ["right", 14, 55],
    ["left", 13, 7], ["right", 13, 94], ["left", 20, 51],
    ["right", 20, 51], ["left", 19, 88], ["right", 19, 10],
    ["left", 8, 49], ["right", 8, 49], ["left", 19, 25],
    ["right", 19, 78], ["right", 19, 27],
  ],
  leadership: [
    ["left", 4, 83], ["left", 4, 18], ["left", 15, 50],
    ["left", 26, 83], ["left", 26, 18], ["right", 4, 51],
    ["left", 14, 94], ["left", 14, 8], ["left", 20, 100],
    ["right", 3, 91], ["right", 3, 11], ["left", 20, 52],
    ["left", 10, 99], ["left", 20, 7], ["left", 20, 1],
    ["right", 6, 74], ["right", 6, 28],
  ],
  collaboration: [
    ["left", 5, 82], ["left", 5, 20], ["left", 16, 49],
    ["left", 27, 82], ["left", 27, 20], ["left", 37, 49],
    ["left", 15, 93], ["left", 15, 9], ["left", 37, 91],
    ["left", 37, 9], ["left", 40, 25], ["left", 21, 49],
    ["left", 32, 49], ["left", 21, 95], ["left", 21, 6],
    ["left", 32, 96], ["left", 32, 5],
  ],
};

const workflowStarOrders: Record<string, readonly number[]> = {
  vision: [1, 16, 10, 0, 7, 6, 11, 2, 8, 12, 5, 3, 9, 4, 15, 14, 13],
  integrity: [6, 8, 5, 3, 1, 13, 2, 0, 7, 4, 9, 10, 11, 16, 12, 15, 14],
  sustainability: [6, 4, 7, 10, 3, 5, 9, 1, 16, 12, 13, 15, 8, 14, 2, 11, 0],
  leadership: [7, 0, 5, 8, 4, 1, 9, 2, 11, 10, 6, 16, 12, 3, 14, 13, 15],
  collaboration: [6, 16, 3, 1, 0, 8, 7, 5, 10, 14, 4, 13, 9, 2, 12, 15, 11],
};

const getWorkflowStarPlacements = (tone: string) =>
  workflowStarOrders[tone].map(
    (placementIndex) => workflowStarLayouts[tone][placementIndex],
  );

const principles = [
  {
    tone: "green",
    title: "Vision",
    text: "No imagination means no prototype. No prototype means no build.",
  },
  {
    tone: "rose",
    title: "Integrity",
    text: "Underpromise and overdeliver - never the other way around.",
  },
  {
    tone: "cyan",
    title: "Sustainability",
    text: "A product that doesn't hold up over time, simply isn't a viable product.",
  },
  {
    tone: "amber",
    title: "Leadership",
    text: "Making the difficult decisions isn't always fun -- but it's always necessary.",
  },
  {
    tone: "violet",
    title: "Collaboration",
    text: "A team is never stronger than its weakest link.",
  },
];

function PhonePreview({
  title,
  metric,
  variant,
  href,
  screenImageSrc,
  screenImageAlt,
}: {
  href?: string;
  title: string;
  metric: string;
  variant: "commerce" | "finance";
  screenImageSrc?: string;
  screenImageAlt?: string;
}) {
  const className = `phone-shell phone-shell-${variant}${
    screenImageSrc ? " phone-shell-capture" : ""
  }${href ? " phone-shell-link" : ""}`;
  const content = screenImageSrc ? (
    <Image
      alt={screenImageAlt ?? `${title} app screen`}
      className="phone-framed-image"
      fill
      priority
      sizes="245px"
      src={screenImageSrc}
    />
  ) : (
    <>
      <div className="phone-speaker" />
      <div className="phone-screen">
        <div className="phone-status">
          <span>{title}</span>
          <span>5G</span>
        </div>
        <div className="phone-chart">
          <div />
          <div />
          <div />
          <div />
        </div>
        <div className="phone-cardline wide" />
        <div className="phone-cardline" />
        <div className="phone-grid">
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="phone-cta">{metric}</div>
      </div>
    </>
  );

  if (href) {
    return (
      <a
        aria-label={`Open ${title} case study`}
        className={className}
        href={href}
      >
        {content}
      </a>
    );
  }

  return <div className={className}>{content}</div>;
}

function TabletPreview() {
  return (
    <div className="tablet-shell tablet-shell-capture">
      <Image
        alt="Cinerific app preview"
        className="tablet-framed-image"
        fill
        priority
        sizes="456px"
        src="/images/cinerific-hero-tablet-tab-s7-uniform.png"
      />
    </div>
  );
}

export default function Home() {
  return (
    <main className="landing-page" id="top">
      <LandingNavFrame>
        <div className="site-shell">
          <MainNavBar />
        </div>
      </LandingNavFrame>

      <section className="hero">
        <div className="site-shell">
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="eyebrow hero-eyebrow">
                <span className="hero-eyebrow-underline">User-friendly</span>{" "}
                <span className="hero-eyebrow-box">UI/UX</span>
                <span className="hero-eyebrow-period">,</span>
                <br />
                <span className="hero-eyebrow-underline">Butter-Smooth</span>{" "}
                <span className="hero-eyebrow-box">Front-End</span>
                <span className="hero-eyebrow-period">,</span>
                <br />
                <span className="hero-eyebrow-underline">
                  Deep, Dependable
                </span>{" "}
                <span className="hero-eyebrow-box">Back-End</span>
                <span className="hero-eyebrow-period">.</span>
              </p>
              <h1>
                    Full-Stack
                <br />
                    <span className="hero-prismatic-headline">
                      <span style={{ whiteSpace: "nowrap" }}>React&nbsp;Native&nbsp;/</span>
                      <br />
                      Kotlin
                    </span>
                    <br />
                    Developer
              </h1>
              <HeroLede />

              <div className="hero-actions">
                <div className="hero-project-action">
                  <span
                    className="hero-view-label carousel-button-project-word"
                    aria-hidden
                  >
                    <span
                      className="hero-view-label-stack"
                      style={{
                        display: "grid",
                        gap: "0.28em",
                        justifySelf: "start",
                        marginLeft: "var(--hero-view-stack-left, 0px)",
                        textAlign: "left",
                        width: "max-content",
                      }}
                    >
                      <span
                        className="hero-view-word"
                        aria-label="Check Out"
                      >
                        Check Out
                      </span>
                      <span
                        className="hero-project-word"
                        aria-label="Projects"
                      >
                        Projects
                      </span>
                    </span>
                  </span>
                  <ProjectCarouselButton />
                </div>
                <div className="hero-social-buttons">
                  <a
                    className="button button-secondary hero-social-button github-button"
                    href="https://github.com/Prahlin"
                    rel="noreferrer"
                    style={{
                      background: "#000",
                      borderColor: "#000",
                      color: githubButtonTextColor,
                    }}
                    target="_blank"
                  >
                    <GitHubBracesMark />
                    <span className="github-label-text" data-text="GitHub">
                      GitHub
                    </span>
                  </a>
                  <a
                    aria-label="LinkedIn"
                    className="button button-secondary hero-social-button linkedin-button"
                    href="https://linkedin.com/in/mprahl"
                    rel="noreferrer"
                    style={{
                      background: linkedInButtonColor,
                      borderColor: linkedInButtonColor,
                      color: "#fff",
                    }}
                    target="_blank"
                  >
                    <LinkedInMark />
                    <Image
                      alt=""
                      className="social-label-image linkedin-label-image"
                      height={70}
                      src="/images/social-labels/linkedin-label.png"
                      width={254}
                    />
                  </a>
                  <a
                    aria-label="Resume"
                    className="button button-secondary hero-social-button resume-button"
                    href="https://www.instagram.com/"
                    rel="noreferrer"
                    style={{
                      background: resumeButtonColor,
                      borderColor: resumeButtonColor,
                      color: "#fff",
                    }}
                    target="_blank"
                  >
                    <ResumeDownloadMark />
                    <Image
                      alt=""
                      className="social-label-image resume-label-image"
                      height={70}
                      src="/images/social-labels/resume-label.png"
                      width={244}
                    />
                  </a>
                </div>
              </div>

              <div className="stack-row" aria-label="Primary stack">
                {stackChips.map((chip) => (
                  <span key={chip}>{chip}</span>
                ))}
              </div>

              <div className="proof-panel">
                <div className="proof-column">
                  <div className="proof-item">
                    <Triangle aria-hidden size={18} />
                    <span>Vercel</span>
                  </div>
                  <div className="proof-item">
                    <Database aria-hidden size={18} />
                    <span>EAS</span>
                  </div>
                </div>
                <div className="proof-column">
                  <div className="proof-item">
                    <CreditCard aria-hidden size={18} />
                    <span>Stripe</span>
                  </div>
                  <div className="proof-item">
                    <MailCheck aria-hidden size={18} />
                    <span>Postmark</span>
                  </div>
                </div>
                <div className="proof-column">
                  <div className="proof-item">
                    <Store aria-hidden size={18} />
                    <span>GGL Play</span>
                  </div>
                  <div className="proof-item">
                    <Apple aria-hidden size={18} />
                    <span>App Store</span>
                  </div>
                </div>
              </div>
            </div>

            <ProfileOrbit className="profile-orbit-wide" />
            <HeroBridgeQuote className="hero-bridge-quote-wide" />

            <div className="hero-visual" aria-label="Portfolio preview">
              <ProfileOrbit className="profile-orbit-compact" />
              <HeroBridgeQuote className="hero-bridge-quote-compact" />

              <div className="phone-stage">
                <TabletPreview />
                <PhonePreview
                  title="Alla Vostra"
                  metric="Checkout ready"
                  variant="commerce"
                  href="/projects/alla-vostra"
                  screenImageSrc="/images/alla-vostra-hero-startup-framed.png"
                  screenImageAlt="Alla Vostra startup screen"
                />
                <PhonePreview
                  title="CreditKing"
                  metric="Finance UI"
                  variant="finance"
                  screenImageSrc="/images/landing-hero-finance-framed.png"
                  screenImageAlt="Prahl.dev portfolio portrait screenshot"
                />
              </div>
            </div>
          </div>

          <ProofStats stats={proofStats} />
        </div>
      </section>

      <FeaturedCaseStudies />

      <UiUxDecisionShowcase
        decisions={uiUxDecisions}
        subtitle="5 'Keys' to User Interface Design That 'Lock' In the User Experience"
        title="My UI / UX Philosophy"
        // Add screenshotSrc="/images/your-screenshot.png" when your image is ready.
      />

      <section className="stack-section" id="stack">
        <div className="site-shell split-section">
          <SectionHeading
            kicker="How I Roll"
            title="My Dev Stack"
          />
          <div className="capability-grid">
            <div data-stack-tone="purple">
              <MonitorSmartphone aria-hidden />
                    <h3>Cross-platform core</h3>
              <ul className="capability-list">
                <StackTerm icon={siReact} label="React + React Native" />
                <StackTerm icon={siTypescript} label="TypeScript" />
                <StackTerm icon={siJavascript} label="JavaScript" />
                <StackTerm icon={siHtml5} label="HTML" />
                <StackTerm icon={siExpo} label="Expo + Expo Router" />
                <StackTerm icon={siNextdotjs} label="Next.js" />
                <StackTerm icon={siTailwindcss} label="Tailwind CSS" />
                <StackTerm icon={siSvg} label="SVG + React Native SVG" />
                <StackTerm
                  label="Motion for React"
                  symbol={Waves}
                  symbolLabel="Animation symbol"
                />
                <StackTerm
                  label="React Native Reanimated"
                  symbol={Activity}
                  symbolLabel="Native animation symbol"
                />
              </ul>
            </div>
            <div data-stack-tone="blue">
              <Braces aria-hidden />
                    <h3>Backend &amp; services</h3>
              <ul className="capability-list">
                <StackTerm icon={siNodedotjs} label="Node.js" />
                <StackTerm
                  icon={siVercel}
                  iconStroke="rgba(1, 10, 7, 0.88)"
                  label="Vercel Serverless Routes"
                />
                <StackTerm
                  label="Server-side Validation"
                  symbol={ShieldCheck}
                />
                <StackTerm
                  icon={siStripe}
                  label="Stripe RN + PaymentIntents/Webhooks"
                />
                <StackTerm icon={siPaypal} label="PayPal REST" />
                <StackTerm label="Postmark Messaging" postmark />
                <StackTerm icon={siPostman} label="Postman" />
              </ul>
            </div>
            <div data-stack-tone="green">
              <Smartphone aria-hidden />
                    <h3>Platform-native &amp; release</h3>
              <ul className="capability-list">
                <StackTerm icon={siKotlin} label="Kotlin" />
                <StackTerm icon={siSwift} label="Swift" />
                <StackTerm icon={siJetpackcompose} label="Jetpack Compose" />
                <StackTerm icon={siGradle} label="Gradle" />
                <StackTerm
                  icon={siAndroidstudio}
                  label="Android Studio + Emulator/AVD"
                />
                <StackTerm
                  label="ADB"
                  symbol={Usb}
                  symbolLabel="USB connection symbol"
                />
                <StackTerm icon={siExpo} label="EAS Build + Submit" />
                <StackTerm
                  imageAlt="Google Play logo"
                  imageSrc="/images/google-play-official-triangle.png"
                  label="Google Play AAB"
                />
                <StackTerm
                  imageAlt="App Store logo"
                  imageSrc="/images/app-store-mark.svg"
                  label="App Store IPA"
                />
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section
        className="aboutdev-section aboutdev-story-section"
        id="workflow"
      >
        <WorkflowViewportFocus />
        <div className="site-shell">
          <div className="aboutdev-section-head">
            <div>
              <p className="aboutdev-eyebrow">The Way I Work</p>
              <h2>My Workflow</h2>
            </div>
            <p>
              This page is personal, but it stays practical. Every story beat
              ties back to a skill, artifact, or production outcome.
            </p>
          </div>

          <div className="aboutdev-timeline">
            {timelineItems.map((item, index) => (
              <article
                className="aboutdev-timeline-item aboutdev-timeline-item--without-proof"
                data-workflow-tone={item.tone}
                key={item.title}
              >
                <span className="aboutdev-timeline-index">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div
                  className="aboutdev-timeline-images aboutdev-timeline-images--full-width"
                  aria-label={`${item.title} workflow reference`}
                >
                  <div className="aboutdev-timeline-image">
                    <Image
                      alt={timelineHeaderImages[index].alt}
                      fill
                      sizes="100vw"
                      src={timelineHeaderImages[index].src}
                    />
                  </div>
                  <div
                    className="aboutdev-workflow-star-cutouts"
                    aria-hidden="true"
                  >
                    {getWorkflowStarPlacements(item.tone).map(
                      ([side, distance, top], starIndex) => (
                      <span
                        className={`aboutdev-workflow-star aboutdev-workflow-star--${side} aboutdev-workflow-star--cutout`}
                        key={starIndex}
                        style={
                          {
                            "--workflow-star-distance": `${distance}%`,
                            "--workflow-star-top": `${top}%`,
                          } as CSSProperties
                        }
                      />
                      ),
                    )}
                  </div>
                  <div className="aboutdev-workflow-stars" aria-hidden="true">
                    {getWorkflowStarPlacements(item.tone).map(
                      ([side, distance, top], starIndex) => (
                      <span
                        className={`aboutdev-workflow-star aboutdev-workflow-star--${side}`}
                        key={starIndex}
                        style={
                          {
                            "--workflow-star-distance": `${distance}%`,
                            "--workflow-star-top": `${top}%`,
                          } as CSSProperties
                        }
                      />
                      ),
                    )}
                  </div>
                </div>
                <div className="aboutdev-timeline-copy">
                  <h3>
                    <span
                      className="aboutdev-timeline-title"
                      data-title={item.title}
                    >
                      {item.title}
                    </span>
                  </h3>
                  {item.points ? (
                    <ol className="aboutdev-timeline-points">
                      {item.points.map((point, pointIndex) => (
                        <li key={point}>
                          <span className="aboutdev-workflow-point-label">
                            {point}
                          </span>
                          <WorkflowImageSelector
                            images={item.images[pointIndex]}
                            label={`${item.title}: ${point}`}
                            optionLabels={
                              point === "Industry Analysis"
                                ? [
                                    "Current Trends",
                                    "Best Practices",
                                    "Competitive Advantage",
                                  ]
                                : point === "Benchmarks"
                                ? ["Baselines", "Targets", "Success Metrics"]
                                : point === "BG Research"
                                ? [
                                    "Technical Landscape",
                                    "Market Signals",
                                    "User Insights",
                                  ]
                                : point === "Discuss"
                                ? ["Vision", "Expectations", "Time Table"]
                                : point === "Prototype"
                                ? ["Mockups", "Wireframing", "Interactive Demo"]
                                : point === "Scaffold"
                                ? ["Scoping", "Revision", "Log Generation"]
                                : point === "Build"
                                ? ["Architecture", "Implementation", "Integration"]
                                : point === "Testing"
                                ? ["Device Validation", "Peer Review", "QA Verification"]
                                : point === "Deployment"
                                ? ["Infrastructure", "Release Pipeline", "Production"]
                                : point === "Review"
                                ? ["Code Review", "Product Review", "Final Audit"]
                                : point === "Measure"
                                ? ["Core Metrics", "Performance Trends", "Live Signals"]
                                : point === "Handoff"
                                ? ["Documentation", "Knowledge Transfer", "Ownership"]
                                : point === "Launch"
                                ? ["Release Ready", "Go Live", "Momentum"]
                                : point === "Learn"
                                ? ["Findings", "Adaptation", "Improvements"]
                                : point === "Upkeep"
                                ? ["Maintenance", "Optimization", "Support"]
                                : undefined
                            }
                          />
                        </li>
                      ))}
                    </ol>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="aboutdev-section aboutdev-principles-section"
        id="values"
      >
        <div className="site-shell">
          <div className="aboutdev-section-head aboutdev-principles-head">
            <div>
              <p className="aboutdev-eyebrow">What I Represent</p>
              <h2>My Values</h2>
            </div>
          </div>

          <CoreBeliefsOrbit principles={principles} />
        </div>
      </section>

      <ProductivityHacks />

      <section className="worklog-section" id="worklog">
        <div className="site-shell worklog-layout">
          {[
            {
              className: "workspace-panel-space",
              title: "Work Space",
              items: worklogItems.slice(0, 2),
            },
            {
              className: "workspace-panel-tools",
              title: "Work Tools",
              items: worklogItems.slice(2),
            },
          ].map((panel) => (
            <div
              className={`workspace-panel ${panel.className}`}
              key={panel.title}
            >
              <SectionHeading title={panel.title} />
              <div className="timeline">
                {panel.items.map((item) => (
                  <div
                    key={item.label}
                    data-workspace-tone={item.tone}
                    className={`timeline-item${
                      panel.className === "workspace-panel-tools"
                        ? " timeline-item-software"
                        : ""
                    }${
                      item.label === "QA DEVS" ? " timeline-item-qa" : ""
                    }${
                      item.label === "ART / DESIGN"
                        ? " timeline-item-design"
                        : ""
                    }`}
                  >
                    <span className="workspace-eyebrow">
                      {item.icon}
                      <span
                        aria-label={item.label}
                        className="workspace-eyebrow-label"
                      >
                        <span
                          aria-hidden="true"
                          className="workspace-eyebrow-label-top"
                        >
                          {item.label.includes(" / ")
                            ? `${item.label.split(" / ")[0]} /`
                            : item.label.split(" ")[0]}
                          {item.label.includes(" ") ? (
                            <span className="workspace-eyebrow-label-bottom">
                              {item.label.includes(" / ")
                                ? item.label.split(" / ")[1]
                                : item.label.split(" ").slice(1).join(" ")}
                            </span>
                          ) : null}
                        </span>
                        {item.label.includes(" ") ? (
                          <span className="workspace-eyebrow-label-sr">
                            {item.label.includes(" / ")
                              ? item.label.split(" / ")[1]
                              : item.label.split(" ").slice(1).join(" ")}
                          </span>
                        ) : null}
                      </span>
                    </span>
                    <p>{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="site-shell contact-panel">
          <div>
            <p className="eyebrow">Available for full stack mobile work</p>
            <h2>Let’s build something crisp, fast, and release-ready.</h2>
          </div>
          <a
            className="button button-primary"
            href="mailto:martin@prahlproductions.com"
          >
            <Mail aria-hidden size={18} />
            martin@prahlproductions.com
          </a>
        </div>
      </section>
    </main>
  );
}
