function SchedulingBlock({ timeRange, selected, onSelect }) {
  return (
    <button
      className={`scheduling-block ${selected ? "selected" : ""}`}
      onClick={() => onSelect(timeRange)}
    >
      {timeRange}
    </button>
  );
}

export default SchedulingBlock;
