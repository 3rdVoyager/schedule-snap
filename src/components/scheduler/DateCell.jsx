function DateCell({ date, active, selected, onViewingDateSelect }) {
  if (!date) {
    return <span className="date-placeholder" />;
  }

  return (
    <button
      type="button"
      disabled={!active}
      className={`date-button ${active ? "active" : ""} ${
        selected ? "selected" : ""
      }`}
      onClick={() => onViewingDateSelect(date.key)}
    >
      {date.date.getDate()}
    </button>
  );
}

export default DateCell;
