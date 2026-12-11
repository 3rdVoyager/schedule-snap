function TimeCell({ time, label, selected, onTimeSelect }) {
  return (
    <button
      type="button"
      className={`time-button ${selected ? "selected" : ""}`}
      onClick={() => onTimeSelect(time)}
      aria-pressed={selected}
    >
      <span className="time-label">{label}</span>
    </button>
  );
}

export default TimeCell;