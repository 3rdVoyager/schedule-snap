import { useParams, Link } from "react-router";
import SchedulingGrid from "../components/SchedulingGrid";

function PollPage() {
  const { id } = useParams();

  return (
    <>
      <Link to="/polls">All Polls</Link>
      <h1>Poll {id}</h1>
      <SchedulingGrid></SchedulingGrid>
    </>
  );
}

export default PollPage;
