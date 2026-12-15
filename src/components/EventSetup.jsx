import { useState } from "react";
import { useNavigate } from "react-router";
import ErrorState from "./ErrorState.jsx";
import "../forms.css";

function getCurrentDateTime() {
  const now = new Date();
  const offset = now.getTimezoneOffset() * 60000;

  return new Date(now.getTime() - offset).toISOString().slice(0, 16);
}

function EventSetup({ event, onCreateEvent, onUpdateEvent, successPath }) {
  const navigate = useNavigate();
  const [title, setTitle] = useState(event?.title || "");
  const [description, setDescription] = useState(event?.description || "");
  const [startDate, setStartDate] = useState(
    event?.startDate || getCurrentDateTime(),
  );
  const [endDate, setEndDate] = useState(event?.endDate || "");
  const [error, setError] = useState(null);

  if (error) {
    return <ErrorState error={error} />;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim() || !startDate || !endDate) {
      alert("Please fill in all fields");
      return;
    }
    if (new Date(startDate) >= new Date(endDate)) {
      alert("Start date must be before end date");
      return;
    }

    const newEvent = {
      title,
      description,
      startDate,
      endDate,
    };

    try {
    const savedEvent = event
        ? await onUpdateEvent(newEvent)
        : await onCreateEvent(newEvent);

      navigate(successPath || `/app/events/${savedEvent.id}/manage`);
    } catch (error) {
      setError(error);
    }
  }
  return (
    <main className="form-page">
      <h1>{event ? "Edit Event" : "Create Event"}</h1>
      <form className="form-card" onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="title">Title</label>
          <input
            className="form-input"
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
        <div className="form-field">
          <label htmlFor="description">Description</label>
          <input
            className="form-input"
            type="text"
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
        <div className="form-field">
          <label htmlFor="startDate">Start Date and Time</label>
          <input
            className="form-input"
            id="startDate"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            type="datetime-local"
          />
        </div>
        <div className="form-field">
          <label htmlFor="endDate">End Date and Time</label>
          <input
            className="form-input"
            id="endDate"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            type="datetime-local"
          />
        </div>
        <button type="submit">{event ? "Update Event" : "Create Event"}</button>
      </form>
    </main>
  );
}

export default EventSetup;
