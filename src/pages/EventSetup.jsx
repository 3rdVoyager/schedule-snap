import { useState } from "react";
import { useNavigate } from "react-router";
import "../forms.css";

function getCurrentDateTime() {
  const now = new Date();
  const offset = now.getTimezoneOffset() * 60000;

  return new Date(now.getTime() - offset).toISOString().slice(0, 16);
}

function EventSetup({ setEvents }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [startDate, setStartDate] = useState(getCurrentDateTime());
  const [endDate, setEndDate] = useState("");
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim() || !startDate || !endDate) {
      alert("Please fill in all fields");
      return;
    }
    if (new Date(startDate) >= new Date(endDate)) {
      alert("Start date must be before end date");
      return;
    }
    const id = Date.now();
    const newEvent = { id, title, description, startDate, endDate, responses: [] };
    setEvents((currentEvents) => [...currentEvents, newEvent]);
    navigate(`/events/${id}`);
  }
  return (
    <main className="form-page">
      <h1>Event Setup</h1>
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
          <label htmlFor="period">Start Date and Time</label>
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
        <button type="submit">Create Event</button>
      </form>
    </main>
  );
}

export default EventSetup;
