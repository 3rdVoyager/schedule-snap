import { Link } from "react-router";
import "../EmptyState.css";

function EmptyState({ title, message, actionLabel, actionTo }) {
  return (
    <section className="empty-state" aria-live="polite">
      <div className="empty-state-icon" aria-hidden="true">
        <span className="material-symbols-outlined">
          indeterminate_question_box
        </span>
      </div>
      <h2>{title}</h2>
      <p>{message}</p>
      {actionLabel && actionTo ? (
        <Link className="button button-primary" to={actionTo}>
          {actionLabel}
        </Link>
      ) : null}
    </section>
  );
}

export default EmptyState;
