import SchedulingDay from "./SchedulingDay";
import "../Scheduling.css";

function SchedulingGrid() {
  return (
      <div className="scheduling-grid">
      <SchedulingDay day="Monday"></SchedulingDay>
      <SchedulingDay day="Tuesday"></SchedulingDay>
      <SchedulingDay day="Wednesday"></SchedulingDay>
      <SchedulingDay day="Thursday"></SchedulingDay>
      <SchedulingDay day="Friday"></SchedulingDay>
      <SchedulingDay day="Saturday"></SchedulingDay>
      <SchedulingDay day="Sunday"></SchedulingDay>
    </div>
  );
}

export default SchedulingGrid;