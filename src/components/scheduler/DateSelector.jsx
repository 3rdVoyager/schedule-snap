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
          <button
            type="button"
            aria-label="Previous month"
            title="Previous month"
            onClick={() => changeMonth(viewingMonth, -1)}
          >
            ←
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
          <button
            type="button"
            aria-label="Next month"
            title="Next month"
            onClick={() => changeMonth(viewingMonth, 1)}
          >
            →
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
      <div className="date-selector-details">
        <h2>
          {new Date(`${viewingDate}T00:00:00`).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
          })}
        </h2>
        <p>Click a time row to mark when you are available.</p>
      </div>
    </div>
  );
}

export default DateSelector;
