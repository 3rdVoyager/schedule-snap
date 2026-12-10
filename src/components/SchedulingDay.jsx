import SchedulingBlock from "./SchedulingBlock";
function SchedulingDay({ day, selectedTimes, slotLevels, onToggleTime, readOnly }) {
  return (
    <div className="scheduling-day">
      <h2>{day}</h2>
      {[...Array(24).keys()].map((hour) => {
        const timeRange = `${hour}:00 - ${hour + 1}:00`;
        const slot = `${day} ${timeRange}`;
        return (
          <SchedulingBlock
            key={hour}
            timeRange={timeRange}
            selected={selectedTimes?.includes(slot)}
            slotLevel={slotLevels?.[slot]}
            onToggleTime={() => onToggleTime(slot)}
            readOnly={readOnly}
          />
        );
      })}
    </div>
  );
}

export default SchedulingDay;
