import SchedulingDay from "./SchedulingDay";
import "../Scheduling.css";

function SchedulingGrid({ selectedTimes, onToggleTime, readOnly }) {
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
          onToggleTime={onToggleTime}
          readOnly={readOnly}
        ></SchedulingDay>
      ))}
    </div>
  );
}

export default SchedulingGrid;
