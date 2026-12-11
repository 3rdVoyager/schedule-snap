import TimeCell from "./TimeCell";

function TimeSelector({ viewingDate, selectedTimes, onTimeSelect }) {
  if (!viewingDate) {
    return <p>Select a date to view available times.</p>;
  }

  return (
    <div className="time-selector">
      <div className="time-grid">
        {[...Array(24).keys()].map((hour) => {
          const timeRange = `${hour}:00 - ${hour + 1}:00`;
          const slot = `${viewingDate} ${timeRange}`;
          return (
            <TimeCell
              key={slot}
              time={slot}
              label={timeRange}
              selected={selectedTimes.includes(slot)}
              onTimeSelect={onTimeSelect}
            />
          );
        })}
      </div>
    </div>
  );
}

export default TimeSelector;
