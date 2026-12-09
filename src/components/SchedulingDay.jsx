import SchedulingBlock from "./SchedulingBlock";
function SchedulingDay({ day }) {
    return (
        <div className="scheduling-day">
            <h2>{day}</h2>
            {[...Array(24).keys()].map((hour) => {
                const timeRange = `${hour}:00 - ${hour + 1}:00`;
                return <SchedulingBlock key={hour} timeRange={timeRange} />;
            })}
        </div>
    );
}

export default SchedulingDay;