import { useNavigate, Link } from "react-router";
import "../Home.css";
import Header from "../components/Header";

function Home({ setPolls, polls }) {
  const navigate = useNavigate();

  function createPoll() {
    const newPoll = { id: Date.now() };
    setPolls((currentPolls) => [...currentPolls, newPoll]);
    navigate(`/polls/${newPoll.id}`);
  }

  return (
    <>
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
