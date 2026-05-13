import { useState } from "react";

function CounterApp() {
    const [count, setCount] = useState(0)
    return (
        <div
            style={{
                margin: "30px",
                padding: "40px",
                height: "200px",
                backgroundColor: "white",
                borderRadius: "8px",
                width: "400px"
            }}>
            <h1 style={{ color: "black", fontSize: "40px", fontWeight: "bold" }} >Counter Application</h1>

            <h2 style={{ fontSize: "40px", color: "black" }}>{count}</h2>

            <button onClick={() => setCount(count + 5)} style={{
                margin: "20px"
            }}> Increase</button>

            <button onClick={() => setCount(count - 5)} style={{
                margin: "20px"
            }}> Decrease</button>

            <button onClick={() => setCount(0)} style={{
                margin: "20px"
            }}> reset</button>


        </div>
    )
}
export default CounterApp;