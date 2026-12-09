import { useNavigate, Link } from "react-router";
import "../Home.css";

function Home() {

  return (
    <>
      <main className="page-main">
        <section className="hero" id="hero">
          <div className="hero-content">
            <h1>
              <span className="text-primary">Schedule</span>
              <span className="text-accent">Snap</span>
            </h1>
            <p className="lead">
              Find the best possible time for your group to meet — with
              scheduling windows, custom availability, and ranked
              recommendations in seconds.
            </p>
            <div className="site-buttons">
              <Link
                to="/polls"
                className="button button-primary"
              >
                Create an event
              </Link>
            </div>
          </div>
          <figure className="screenshot-frame">
            <div className="screenshot-placeholder" aria-hidden="true">
              Screenshot — Manage view with recommendations
            </div>
            <figcaption>
              Organizer dashboard showing ranked time recommendations.
            </figcaption>
          </figure>
        </section>

        <section className="content-section">
          <h2>See it in the product</h2>
          <p className="section-intro">
            Create, respond, and decide — one link-based flow for every group
            meeting.
          </p>
          <div className="screenshot-row">
            <figure className="screenshot-frame">
              <div className="screenshot-placeholder" aria-hidden="true">
                Screenshot — Create event &amp; windows
              </div>
              <figcaption>Create — scheduling windows</figcaption>
            </figure>
            <figure className="screenshot-frame">
              <div className="screenshot-placeholder" aria-hidden="true">
                Screenshot — Respond with preferences
              </div>
              <figcaption>Respond — availability &amp; ranking</figcaption>
            </figure>
            <figure className="screenshot-frame">
              <div className="screenshot-placeholder" aria-hidden="true">
                Screenshot — Recommendations &amp; results
              </div>
              <figcaption>Decide — ranked recommendations</figcaption>
            </figure>
          </div>
        </section>

        <section className="content-section cta-section">
          <h2>Ready to stop guessing meeting times?</h2>
          <p className="section-intro">
            Create an event in minutes — no accounts, free, and open source.
          </p>
          <div className="site-buttons">
            <Link
              to="/polls"
              className="button button-primary"
            >
              Create an event
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}

export default Home;
