import DateCell from "./DateCell";

function Week({ dates, activeDates, selectedDay, onViewingDateSelect }) {
  return (
    <div className="week">
      {dates.map((date, index) =>
        date ? (
          <DateCell
            key={date.key}
            date={date}
            active={activeDates.includes(date.key)}
            selected={selectedDay === date.key}
            onViewingDateSelect={onViewingDateSelect}
          />
        ) : (
          <span key={`empty-${index}`} className="date-placeholder" />
        ),
      )}
    </div>
  );
}

export default Week;
