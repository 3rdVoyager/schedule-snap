
function SchedulingBlock({ timeRange }) {
    function handleClick(e) { 
        e.target.classList.toggle("selected");
    }

    return (<button className="scheduling-block" onClick={(e) => handleClick(e)}>
        { timeRange }
    </button>);
}

export default SchedulingBlock;
