import TimeCell from "./TimeCell";

function isSlotInRange(viewingDate, hour, startDate, endDate) {
  const hourText = String(hour).padStart(2, "0");
  const slotStart = new Date(`${viewingDate}T${hourText}:00:00`);
  const slotEnd = new Date(slotStart);

  slotEnd.setHours(slotEnd.getHours() + 1);

  return slotStart >= startDate && slotEnd <= endDate;
}

function TimeSelector({
  viewingDate,
  startDate,
  endDate,
  selectedTimes,
  onTimeSelect,
}) {
  if (!viewingDate) {
    return <p>Select a date to view available times.</p>;
  }

  return (
    <div className="time-selector">
      <div className="time-grid">
        {[...Array(24).keys()].map((hour) => {
          const timeRange = `${hour}:00 - ${hour + 1}:00`;
          const slot = `${viewingDate} ${timeRange}`;
          const active = isSlotInRange(viewingDate, hour, startDate, endDate);
          return (
            <TimeCell
              key={slot}
              time={slot}
              label={timeRange}
              selected={selectedTimes.includes(slot)}
              active={active}
              onTimeSelect={onTimeSelect}
            />
          );
        })}
      </div>
    </div>
  );
}

export default TimeSelector;
