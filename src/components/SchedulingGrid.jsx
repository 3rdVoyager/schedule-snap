import SchedulingDay from "./SchedulingDay";
import "../Scheduling.css";

function SchedulingGrid({ selectedTimes, onUpdateEventResponse, mode }) {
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
          mode={mode}
        ></SchedulingDay>
      ))}
    </div>
  );
}

export default SchedulingGrid;
