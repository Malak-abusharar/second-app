import "./App.css";
import "./theme.css";
import { useState } from "react";
import { FaRegSun, FaMoon} from "react-icons/fa6";
function App() {
  const [feild, setFeild] = useState("React");
  const [level, setLevel] = useState("senior");
  const [count, setCount] = useState(0);
  const [theme, setTheme] = useState();
  return (
    <div className={`App ${theme}`}>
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
      <button
        onClick={() => {
          setCount(count + 10);
        }}
      >
        Counter {count}
      </button>
      <br />
      <br />
    <div>
        <button
          onClick={() => {
            setTheme("dark");
          }}
          style={{ marginRight: "20px" }}
        >
          Dark
        </button>
        <button   onClick={() => {
            setTheme("light");
          }}style={{ marginRight: "20px" }}>Light</button>
        <button
          onClick={() => {
            setTheme("pink");
          }}
        >
          Pink
        </button>
    </div>
    <div>
      <button  onClick={() => {
            setTheme(theme === "dark"? "light" : "dark");
          }}
       style={{marginTop:"30px"}}>
        {theme === "dark"? <FaMoon /> : <FaRegSun />}
       </button>
    </div>
    </div>
  );
}
export default App;
