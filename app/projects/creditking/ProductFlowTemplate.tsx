"use client";

import { useState } from "react";
import { SectionHeading } from "../../PortfolioSections";
import styles from "./template.module.css";

const views = [
  { title: "UI Foundations", groups: [3, 2, 4, 4, 5, 10] },
  { title: "UX Product Flow", groups: [5, 4, 1, 3, 5, 2] },
];

function CaptureGroup({ count }: { count: number }) {
  return (
    <div className="flow-capture-group" aria-hidden>
      <div className={styles.groupCopy} />
      <div className="flow-capture-grid">
        {Array.from({ length: count }, (_, index) => (
          <div className="flow-screen-stack" key={index}>
            <div className="flow-screen-stack-captures">
              <div className={`flow-screen-compact ${styles.phone}`} />
              <div className={`flow-screen-compact ${styles.phone}`} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProductFlowTemplate() {
  const [view, setView] = useState(views[1]);
  const [step, setStep] = useState(0);

  return (
    <>
      <nav className="product-flow-nav" aria-label="CreditKing UI and UX">
        {views.map((item) => (
          <button
            aria-pressed={view === item}
            className={`button ${view === item ? "button-primary" : "button-secondary"}`}
            key={item.title}
            onClick={() => {
              setView(item);
              setStep(0);
            }}
            type="button"
          >
            <span className="product-flow-nav-label">{item.title}</span>
          </button>
        ))}
      </nav>
      <nav className="product-flow-subsection-nav" aria-label={view.title}>
        <ol>
          {[0, ...view.groups].map((_, index) => (
            <li key={index}>
              <button
                aria-pressed={step === index}
                className="product-flow-subsection-button"
                onClick={() => setStep(index)}
                type="button"
              >
                {String(index + 1).padStart(2, "0")}
              </button>
            </li>
          ))}
        </ol>
      </nav>
      <SectionHeading title={view.title} />
      {step === 0 ? (
        <div className="flow-layout flow-layout-single" aria-hidden>
          {view === views[0] ? (
            <div className={`interactive-demo-device ${styles.phone}`} />
          ) : (
            <div className="flow-chart-mockup flow-chart-table-mockup">
              <div className="flow-table-frame" />
            </div>
          )}
        </div>
      ) : (
        <CaptureGroup count={view.groups[step - 1]} />
      )}
    </>
  );
}
