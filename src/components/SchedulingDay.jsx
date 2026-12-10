import SchedulingBlock from "./SchedulingBlock";
function SchedulingDay({ day, selectedTimes, onUpdateEventResponse, mode }) {
  function handleSelect(timeRange) {
    onUpdateEventResponse(day + " " + timeRange);
  }
  
  return (
    <div className="scheduling-day">
      <h2>{day}</h2>
      {[...Array(24).keys()].map((hour) => {
        const timeRange = `${hour}:00 - ${hour + 1}:00`;
        return (
          <SchedulingBlock
            key={hour}
            timeRange={timeRange}
            selected={selectedTimes.includes(day + " " + timeRange)}
            onSelect={mode === "results" ? undefined : handleSelect}
            mode={mode}
          />
        );
      })}
    </div>
  );
}

export default SchedulingDay;
