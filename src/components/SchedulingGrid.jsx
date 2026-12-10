import SchedulingDay from "./SchedulingDay";
import "../Scheduling.css";

function SchedulingGrid({ selectedTimes, slotLevels, onToggleTime, readOnly }) {
  return (
    <div className="scheduling-grid">
      {[
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ].map((day) => (
        <SchedulingDay
          key={day}
          day={day}
          selectedTimes={selectedTimes}
          slotLevels={slotLevels}
          onToggleTime={onToggleTime}
          readOnly={readOnly}
        ></SchedulingDay>
      ))}
    </div>
  );
}

export default SchedulingGrid;
