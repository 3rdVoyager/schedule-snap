import { useState } from "react";
import { loadSettings, saveSettings } from "../utils/storage.js";
import "../Tutorial.css";

const tutorialSteps = [
  {
    id: "create",
    title: "Create an event",
    description: "Click the 'Create Event' button in the sidebar, and fill in the details.",
  },
  {
    id: "share",
    title: "Share the event",
    description: "Click the 'Copy Link' button on the event page to send the event link to the people whose availability you need.",
  },
  {
    id: "results",
    title: "Review the results",
    description: "Check the results page to find the best time for everyone!",
  },
];

function Tutorial() {
  const [checkedSteps, setCheckedSteps] = useState([]);
  const [completed, setCompleted] = useState(false);

  function handleStepChange(stepId) {
    setCheckedSteps((currentSteps) =>
      currentSteps.includes(stepId)
        ? currentSteps.filter((currentStep) => currentStep !== stepId)
        : [...currentSteps, stepId],
    );
  }

  function handleComplete() {
    saveSettings({ ...loadSettings(), tutorialCompleted: true });
    setCompleted(true);
  }

  const isComplete = checkedSteps.length === tutorialSteps.length;

  if (completed) {
    return null;
  }

  return (
    <section className="tutorial-card" aria-labelledby="tutorial-heading">
      <div className="tutorial-header">
        <div>
          <p className="tutorial-eyebrow">Welcome to ScheduleSnap!</p>
          <h2 id="tutorial-heading">Your first event</h2>
        </div>
        <span className="tutorial-progress">
          {checkedSteps.length}/{tutorialSteps.length}
        </span>
      </div>
      <p className="tutorial-description">
        Follow these steps to get started with Schedule Snap.
      </p>
      <ul className="tutorial-steps">
        {tutorialSteps.map((step) => (
          <li key={step.id}>
            <label>
              <input
                type="checkbox"
                checked={checkedSteps.includes(step.id)}
                onChange={() => handleStepChange(step.id)}
              />
              <span>
                <strong>{step.title}</strong>
                <small>{step.description}</small>
              </span>
            </label>
          </li>
        ))}
      </ul>
      <p className="tutorial-footer">
        You can revisit this tutorial anytime by reactivating it in the
        settings.
      </p>
      <button type="button" disabled={!isComplete} onClick={handleComplete}>
        Complete tutorial
      </button>
    </section>
  );
}

export default Tutorial;
