function SchedulingBlock({ timeRange, selected, onToggleTime, readOnly }) {
  return (
    <button
      type="button"
      className={`scheduling-block ${selected ? "selected" : ""} ${readOnly ? "scheduling-block-readonly" : ""}`}
      onClick={readOnly ? undefined : () => onToggleTime(timeRange)}
    >
      {timeRange}
    </button>
  );
}

export default SchedulingBlock;
