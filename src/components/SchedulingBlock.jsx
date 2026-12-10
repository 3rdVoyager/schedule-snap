function SchedulingBlock({ timeRange, selected, slotLevel, onToggleTime, readOnly }) {

  return (
    <button
      type="button"
      className={`scheduling-block ${selected ? "selected" : ""} ${
        readOnly ? "scheduling-block-readonly" : ""
      } ${slotLevel ? `level-${slotLevel}` : ""}`}
      onClick={readOnly ? undefined : () => onToggleTime(timeRange)}
    >
      {timeRange}
    </button>
  );
}

export default SchedulingBlock;
