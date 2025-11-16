import { useState } from "react";

export default function Counter() {
    const [runs, setCount] = useState(0);

    const handleSingle = () => {
        setCount(runs + 1);
    };
    const handleTwo =() =>{
        setCount(runs + 2);
    }
        const handleSix =() =>{
        setCount(runs + 6);
    }

    const mystyle = {
        border: "2px solid yellow",
        padding: "10px",
        margin: "10px",
        borderRadius: "5px"
    };

    return (
        <div style={mystyle}>
            <h3>Count: {runs}</h3>
            <button onClick={handleSingle}>single</button>
            <button onClick={handleTwo}>Two</button>
            <button onClick={handleSix}>six</button>
        </div>
    );
}
