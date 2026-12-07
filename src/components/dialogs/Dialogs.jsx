import { useEffect, useRef, useState } from "react";
import { canUseVisitAnalytics, setVisitAnalytics } from "../../analytics.js";
import ButtonArrow from "../ButtonArrow.jsx";

const preferenceKey = "eldotz-analytics";

function closeOnBackdrop(event) {
  if (event.target !== event.currentTarget) return;
  const bounds = event.currentTarget.getBoundingClientRect();
  if (
    event.clientX < bounds.left ||
    event.clientX > bounds.right ||
    event.clientY < bounds.top ||
    event.clientY > bounds.bottom
  )
    event.currentTarget.close();
}

export default function Dialogs({ project, onProjectClose }) {
  const projectDialog = useRef(null);
  useEffect(() => {
    if (project && !projectDialog.current.open)
      projectDialog.current.showModal();
    document.body.classList.toggle("dialog-open", Boolean(project));
    return () => document.body.classList.remove("dialog-open");
  }, [project]);
  return (
    <>
      <dialog
        className="project-dialog"
        ref={projectDialog}
        onClose={() => onProjectClose()}
        onClick={closeOnBackdrop}
        aria-labelledby="project-dialog-title"
      >
        <button
          className="dialog-close"
          onClick={() => projectDialog.current.close()}
          aria-label="Close project details"
        >
          ×
        </button>
        <div className="dialog-eyebrow">UNBRANDED SOLUTION CONCEPT</div>
        <h2 id="project-dialog-title">{project?.name}</h2>
        <p className="dialog-description">{project?.description}</p>
        <div className="dialog-tags">
          {project?.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <div className="dialog-detail">
          <h3>The possibility</h3>
          <p>{project?.detail}</p>
        </div>
        <p className="dialog-disclaimer">
          An illustrative concept, not a live website or commissioned client
          project.
        </p>
        <a
          className="button button-dark"
          href="#contact"
          onClick={() => projectDialog.current.close()}
        >
          <span className="button-label">Let’s build something like this</span>
          <ButtonArrow />
        </a>
      </dialog>
    </>
  );
}

function AnalyticsChoices({ onChoice }) {
  return (
    <div className="analytics-choices">
      <button type="button" onClick={() => onChoice("allow")}>Allow analytics</button>
      <button type="button" onClick={() => onChoice("decline")}>Decline analytics</button>
    </div>
  );
}

export function PrivacyControls() {
  const dialog = useRef(null);
  const [preference, setPreference] = useState(null);

  function updatePreference(choice) {
    setPreference(choice);
    setVisitAnalytics(choice === "allow");
  }

  useEffect(() => {
    if (!canUseVisitAnalytics()) return;
    const sync = () => {
      let saved;
      try {
        saved = localStorage.getItem(preferenceKey);
      } catch {
        setPreference((current) => current ?? "ask");
        return;
      }
      updatePreference(saved === "allow" || saved === "decline" ? saved : "ask");
    };
    const onStorage = (event) => {
      if (event.key === preferenceKey || event.key === null) sync();
    };
    sync();
    window.addEventListener("storage", onStorage);
    window.addEventListener("pageshow", sync);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("pageshow", sync);
    };
  }, []);

  function choose(choice) {
    try {
      localStorage.setItem(preferenceKey, choice);
    } catch {
      // Honor the choice on this page even when storage is unavailable.
    }
    updatePreference(choice);
  }

  return (
    <>
      <button className="privacy-link" onClick={() => {
        dialog.current.showModal();
        document.body.classList.add("dialog-open");
      }}>
        Privacy notice{" "}
        <svg aria-hidden="true"><use href="#arrow-up-right" /></svg>
      </button>
      <dialog
        className="privacy-dialog"
        ref={dialog}
        onClose={() => document.body.classList.remove("dialog-open")}
        onClick={closeOnBackdrop}
        aria-labelledby="privacy-title"
      >
        <button
          className="dialog-close"
          onClick={() => dialog.current.close()}
          aria-label="Close privacy notice"
        >
          ×
        </button>
        <div className="dialog-eyebrow">YOUR INFORMATION, RESPECTED.</div>
        <h2 id="privacy-title">Privacy notice</h2>
        <p>
          If you allow analytics, we use Google Analytics for Firebase to measure
          visits and see which pages people read. Google uses analytics cookies
          and identifiers to count visits. We do not use advertising cookies.
        </p>
        <p>
          The contact form prepares an email in your email app. Your details are
          not stored by this website. If you choose to send the email, we use
          the information you provide only to respond to your enquiry and
          discuss your project.
        </p>
        <p>
          Please don’t include sensitive personal information in your message.
        </p>
        {preference && (
          <div className="analytics-settings">
            <p role="status">Analytics preference: {preference === "allow" ? "allowed" : preference === "decline" ? "declined" : "not set"}.</p>
            <AnalyticsChoices onChoice={choose} />
          </div>
        )}
      </dialog>
      {preference === "ask" && (
        <aside className="analytics-prompt" aria-label="Optional analytics">
          <p>Allow Google Analytics cookies to help us understand which pages people visit?</p>
          <AnalyticsChoices onChoice={choose} />
        </aside>
      )}
    </>
  );
}
