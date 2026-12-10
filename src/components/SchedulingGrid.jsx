import SchedulingDay from "./SchedulingDay";
import "../Scheduling.css";

function SchedulingGrid({ selectedTimes, onUpdateEventResponse }) {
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
          onUpdateEventResponse={onUpdateEventResponse}
        ></SchedulingDay>
      ))}
    </div>
  );
}

export default SchedulingGrid;
