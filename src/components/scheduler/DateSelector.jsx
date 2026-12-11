import Week from "./Week";
import { getWeeksInMonth } from "../../utils/scheduler";

function DateSelector({
  activeDates,
  viewingDate,
  viewingMonth,
  onViewingMonthSelect,
  onViewingDateSelect,
}) {
  const weeksInMonth = getWeeksInMonth(viewingMonth.month, viewingMonth.year);

  function changeMonth(viewingMonth, amount) {
    const date = new Date(viewingMonth.year, viewingMonth.month + amount, 1);

    onViewingMonthSelect({
      month: date.getMonth(),
      year: date.getFullYear(),
    });
  }

  return (
    <div className="date-selector">
      <div className="date-selector-header">
        <div className="date-selector-month-controls">
          <button onClick={() => changeMonth(viewingMonth, -1)}>
            Previous Month
          </button>
          <div className="date-selector-month">
            {new Date(viewingMonth.year, viewingMonth.month).toLocaleDateString(
              "en-US",
              {
                month: "long",
                year: "numeric",
              },
            )}
          </div>
          <button onClick={() => changeMonth(viewingMonth, 1)}>
            Next Month
          </button>
        </div>
        <div className="date-selector-week-header">
          <div className="date-selector-week-header-day">Sun</div>
          <div className="date-selector-week-header-day">Mon</div>
          <div className="date-selector-week-header-day">Tue</div>
          <div className="date-selector-week-header-day">Wed</div>
          <div className="date-selector-week-header-day">Thu</div>
          <div className="date-selector-week-header-day">Fri</div>
          <div className="date-selector-week-header-day">Sat</div>
        </div>
      </div>
      {weeksInMonth.map((week, index) => (
        <Week
          key={index}
          dates={week}
          activeDates={activeDates}
          selectedDay={viewingDate}
          onViewingDateSelect={onViewingDateSelect}
        />
      ))}
    </div>
  );
}

export default DateSelector;
