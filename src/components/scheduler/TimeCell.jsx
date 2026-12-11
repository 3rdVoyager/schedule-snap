function TimeCell({ time, label, selected, onTimeSelect }) {
  return <button type="button" className={`time-button ${selected ? "selected" : ""}`} onClick={() => onTimeSelect(time)}>{label}</button>;
}

export default TimeCell;