import "./App.css";
import "./theme.css";
import { FaRegSun, FaMoon } from "react-icons/fa6";
import { Link } from "react-router-dom";
import { useContext } from "react";
import Data from "./context/Data";

function App() {
  const {
    feild,
    level,
    Count,
    theme,
    changeField,
    changeLevel,
    changeCount,
    changeTheme,
  } = useContext(Data);
  // const [Data, dispatch] = useReducer(Data);
  return (
    <div className={`App ${theme}`}>
      <h1>My feild is {feild}</h1>
      <button
        onClick={() => {
          changeField();
        }}
      >
        Change Feild
      </button>
      <br />
      <br />
      <h1>I am a {level}</h1>
      <button
        onClick={() => {
          changeLevel();
        }}
      >
        Change Level
      </button>
      <br />
      <br />
      <button
        onClick={() => {
          changeCount();
        }}
      >
        Counter {Count}
      </button>
      <br />
      <br />
      <div>
        <button
          onClick={() => {
            changeTheme("dark");
          }}
          style={{ marginRight: "20px" }}
        >
          Dark
        </button>
        <button
          onClick={() => {
            changeTheme("light");
          }}
          style={{ marginRight: "20px" }}
        >
          Light
        </button>
        <button
          onClick={() => {
            changeTheme("pink");
          }}
        >
          Pink
        </button>
      </div>
      <div>
        <button onClick={() => {
        changeTheme(theme === "light"? "dark" : "light")}}
        style={{ marginTop: "30px" }}>
        {theme === "light" ? <FaMoon /> : <FaRegSun />} 
        </button>
      </div>
      <button style={{ marginTop: "30px" }}>
        <Link to="/Home">Go to Home</Link>
      </button>
    </div>
  );
}
export default App;
