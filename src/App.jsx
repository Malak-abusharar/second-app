import "./App.css";
import { useState } from "react";
function App() {
  const [feild, setFeild] = useState("React");
  const [level, setLevel] = useState("senior");
  const [count, setCount] = useState(0);
  return (
    <>
      <h1>My feild is {feild}</h1>
      <button onClick={() => setFeild("Angular")}>Change Feild</button>
      <br />
      <br />
      <h1>I am a {level}</h1>
      <button
        onClick={() => {
          setLevel("junior");
        }}
      >
        Change Level
      </button>
      <br />
      <br />
      <button onClick={() => {
        setCount(count+10)
      }}>Counter {count}</button>
    </>
  );
}

export default App;
