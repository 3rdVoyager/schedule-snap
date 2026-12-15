import DateSelector from "./DateSelector";
import TimeSelector from "./TimeSelector";
import "../../Scheduler.css";
import { useState } from "react";
import { getDateKey, getDateKeysInRange } from "../../utils/scheduler";

function Scheduler({ startDate, endDate, selectedTimes, onTimeSelect }) {
  const [viewingDate, setViewingDate] = useState(getDateKey(startDate));
  const [viewingMonth, setViewingMonth] = useState({
    month: startDate.getMonth(),
    year: startDate.getFullYear(),
  });
  const activeDates = getDateKeysInRange(startDate, endDate);

  const onViewingMonthSelect = (month) => {
    setViewingMonth(month);
  };

  const onViewingDateSelect = (day) => {
    setViewingDate(day);
  };

  return (
    <div className="scheduler">
      <DateSelector
        activeDates={activeDates}
        viewingDate={viewingDate}
        viewingMonth={viewingMonth}
        onViewingMonthSelect={onViewingMonthSelect}
        onViewingDateSelect={onViewingDateSelect}
      ></DateSelector>
      <TimeSelector
        viewingDate={viewingDate}
        startDate={startDate}
        endDate={endDate}
        selectedTimes={selectedTimes}
        onTimeSelect={onTimeSelect}
      ></TimeSelector>
    </div>
  );
}

export default Scheduler;
