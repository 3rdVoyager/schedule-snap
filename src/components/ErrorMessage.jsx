import { Link } from "react-router";
import "../ErrorMessage.css";

function ErrorMessage({ error }) {
  return (
    <main className="error-page">
      <div className="error-message" role="alert">
        <p className="error-status">Error {error.status ?? "Unknown"}</p>
        <h1>Something went wrong</h1>
        <p>{error.message}</p>
        <Link className="button button-primary" to="/app">
          Back to Dashboard
        </Link>
      </div>
    </main>
  );
}

export default ErrorMessage;
