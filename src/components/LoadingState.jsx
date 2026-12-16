import "../LoadingState.css";

function LoadingState({ message = "Loading..." }) {
  return (
    <div className="loading" aria-live="polite">
      <span className="loading-spinner" aria-hidden="true" />
      <span>{message}</span>
    </div>
  );
}

export default LoadingState;
