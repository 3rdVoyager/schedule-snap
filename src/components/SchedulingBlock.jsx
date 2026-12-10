function SchedulingBlock({ timeRange, selected, onSelect, mode }) {
  return (
    <button
      className={`scheduling-block ${selected ? "selected" : ""} scheduling-block-${mode}`}
      onClick={() => mode === "results" ? undefined : onSelect(timeRange)}
    >
      {timeRange}
    </button>
  );
}

export default SchedulingBlock;
