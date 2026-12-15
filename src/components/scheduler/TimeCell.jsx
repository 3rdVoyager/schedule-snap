function TimeCell({ time, label, selected, active, onTimeSelect }) {
  return (
    <button
      type="button"
      disabled={!active}
      className={`time-button ${selected ? "selected" : ""}`}
      onClick={() => onTimeSelect(time)}
      aria-pressed={selected}
    >
      <span className="time-label">{label}</span>
    </button>
  );
}

export default TimeCell;
