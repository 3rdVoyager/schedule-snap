import { useState } from "react";
import "../forms.css";

function UserInput({ onSubmit }) {
  const [name, setName] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) {
      return;
    }
    onSubmit(name);
    setName("");
  }

  return (
    <section className="form-card">
      <form onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="name">Enter your name</label>
          <input
            className="form-input"
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <button type="submit">Submit</button>
      </form>
    </section>
  );
}

export default UserInput;
