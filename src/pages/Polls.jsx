import { useNavigate, Link } from "react-router";
import "../Polls.css";

function Polls({ setPolls, polls }) {
  const navigate = useNavigate();

  function createPoll() {
    const newPoll = { id: Date.now() };
    setPolls((currentPolls) => [...currentPolls, newPoll]);
    navigate(`/polls/${newPoll.id}`);
  }

  return (
    <main className="polls-page">
      <button onClick={createPoll} className="button button-primary">
        Create an event
      </button>
      {polls.length > 0 && (
        <section className="saved-polls">
          <h2>Your polls</h2>
          <ul>
            {polls.map((poll) => (
              <li key={poll.id}>
                <Link to={`/polls/${poll.id}`}>Poll {poll.id}</Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}

export default Polls;
