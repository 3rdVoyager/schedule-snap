import { Link, useParams } from "react-router";
import MissingEvent from "../components/MissingEvent";
import SchedulingGrid from "../components/SchedulingGrid";

function EventResults({ events }) {
  const { eventId } = useParams();
  const event = events.find((event) => String(event.id) === eventId);

  if (!event) {
    return <MissingEvent />;
  }

  const commonTimes =
    event.responses.length === 0
      ? []
      : event.responses[0].times.filter((time) =>
          event.responses.every((response) => response.times.includes(time)),
        );

  return (
    <main>
      <Link className="button button-primary" to="/events">
        All Events
      </Link>
      <h1>{event.title} Results</h1>
      <SchedulingGrid selectedTimes={commonTimes} readonly={true} />
      {event.responses.length > 0 ? (
        <table>
          <caption>Participant Responses</caption>
          <thead>
            <tr>
              <th scope="col">Participant</th>
              <th scope="col">Available times</th>
            </tr>
          </thead>
          <tbody>
            {event.responses.map((response) => (
              <tr key={response.name}>
                <th scope="row">{response.name}</th>
                <td>{response.times.join(", ")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No responses yet.</p>
      )}
    </main>
  );
}

export default EventResults;
