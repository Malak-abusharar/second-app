import "./App.css";
import "./theme.css";
import { FaRegSun, FaMoon } from "react-icons/fa6";
import { useReducer } from 'react';
const initialData = {feild:"React.js", level:"Senior", Count:0, theme:"light"}
const reducer = (state, action) => {
  switch (action.type) {
    case "CHANGE_FEILD":
      return { ...state, feild: action.newValue };
    default:
      return state;
  }
};
function App() {
  const [Data, dispatch] = useReducer(reducer, initialData);
  return (
    <div className={`App`}>
      <h1>My feild is {Data.feild}</h1>
      <button onClick={() => {
        dispatch({ type: "CHANGE_FEILD", newValue: "Angular" });
      }
      }>Change Feild</button>
      <br />
      <br />
      <h1>I am a {Data.level}</h1>
      <button>Change Level</button>
      <br />
      <br />
      <button>Counter {Data.Count}</button>
      <br />
      <br />
      <div>
        <button style={{ marginRight: "20px" }}>Dark</button>
        <button style={{ marginRight: "20px" }}>Light</button>
        <button>Pink</button>
      </div>
      <div>
        <button style={{ marginTop: "30px" }}>
          <FaMoon /> <FaRegSun />
        </button>
      </div>
    </div>
  );
}
export default App;
