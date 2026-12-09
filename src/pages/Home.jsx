import { useNavigate, Link } from "react-router";

function Home({ setPolls, polls }) {
  const navigate = useNavigate();

  function createPoll() {
    const newPoll = { id: Date.now() };
    setPolls((currentPolls) => [...currentPolls, newPoll]);
    navigate(`/polls/${newPoll.id}`);
  }

  return (
    <>
      <h1>Schedule Snap React</h1>
      <button onClick={createPoll}>Create Poll</button>

      <h2>{polls.length > 0 && "Existing Polls"}</h2>
      <ul>
        {polls.map((poll) => (
          <li key={poll.id}>
            <Link to={`/polls/${poll.id}`}>Poll {poll.id}</Link>
          </li>
        ))}
      </ul>
    </>
  );
}

export default Home;
