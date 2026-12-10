import SchedulingBlock from "./SchedulingBlock";
function SchedulingDay({ day, selectedTimes, onToggleTime, readOnly }) {
  return (
    <div className="scheduling-day">
      <h2>{day}</h2>
      {[...Array(24).keys()].map((hour) => {
        const timeRange = `${hour}:00 - ${hour + 1}:00`;
        return (
          <SchedulingBlock
            key={hour}
            timeRange={timeRange}
            selected={selectedTimes.includes(`${day} ${timeRange}`)}
            onToggleTime={() => onToggleTime(`${day} ${timeRange}`)}
            readOnly={readOnly}
          />
        );
      })}
    </div>
  );
}

export default SchedulingDay;
