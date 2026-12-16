import { Link } from "react-router";
import "../Home.css";

function Home() {
  return (
    <>
      <main>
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
              <Link to="/app/" className="button button-primary">
                Open App
              </Link>
            </div>
          </div>
          <figure className="screenshot-frame">
            <img
              src="/assets/Manage.png"
              alt="Schedule Snap event management page with sharing and organizer controls"
            />
            <figcaption>
              Organizer dashboard.
            </figcaption>
          </figure>
        </section>

        <section className="content-section">
          <h2>See it in the product</h2>
          <div className="screenshot-row">
            <figure className="screenshot-frame">
              <img
                src="/assets/Create.png"
                alt="Schedule Snap create event form"
              />
              <figcaption>Create</figcaption>
            </figure>
            <figure className="screenshot-frame">
              <img
                src="/assets/Respond.png"
                alt="Schedule Snap event response availability grid"
              />
              <figcaption>Respond</figcaption>
            </figure>
            <figure className="screenshot-frame">
              <img
                src="/assets/Results.png"
                alt="Schedule Snap event results with ranked availability"
              />
              <figcaption>Results</figcaption>
            </figure>
          </div>
        </section>

        <section className="content-section cta-section">
          <h2>Ready to stop guessing meeting times?</h2>
          <p className="section-intro">
            Create an event in minutes — no accounts, free, and open source.
          </p>
          <div className="site-buttons">
            <Link to="/app/" className="button button-primary">
              Open App
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}

export default Home;
