import { useState } from "react"

export default function Batsman(){
    const [runs, setRuns] = useState(0);
    const [sixes, setSixes] = useState(0);
    

    const handleSingle = () => {
        const updateRun = runs + 1;
        setRuns(updateRun);
    }
    const handleFour = () => {
        const updateRun = runs + 4;
        setRuns(updateRun);
    }
    const handleSix = () => {
        const updateRun = runs + 6;
        const updatedSixes = sixes + 1;
        setSixes(updatedSixes);
        setRuns(updateRun);
    }

    return (
      <div>
        <h3>Player: Batman</h3>
        {runs > 50 && <p>Your score: 50</p>}
        <h1>Score: {runs}</h1>
        <h3>Sixes: {sixes}</h3>
        <button onClick={handleSingle}>Single</button>
        <button onClick={handleFour}>Four</button>
        <button onClick={handleSix}>Six</button>
      </div>
    );
}
