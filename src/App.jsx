import "./App.css";
import "./theme.css";
import { FaRegSun, FaMoon } from "react-icons/fa6";
import { useReducer } from 'react';
import { Link } from "react-router-dom";
import {useContext } from "react";
import Data from "./context/Data";

// const initialData = {feild:"React.js", level:"Senior", Count:0, theme:"light"}
// const reducer = (state, action) => {
//   switch (action.type) {
//     case "CHANGE_FEILD":
//       return { ...state, feild: action.newValue };
//     case "CHANGE_LEVEL":
//       return { ...state, level: action.newValue };
//     case "CHANGE_COUNT":
//       return { ...state, Count: action.newValue };
//       case "CHANGE_THEME":
//       return { ...state, theme: action.newValue };
//     default:
//       return state;
//   }
// };
function App() {
  const {feild, level, Count, theme,changeField} = useContext(Data);
  // const [Data, dispatch] = useReducer(Data);
  return (
    <div className={`App ${theme}`}>
      <h1>My feild is {feild}</h1>
      {/* <button onClick={() => {
        dispatch({ type: "CHANGE_FEILD", newValue: "Angular" });
      }
      }>Change Feild</button> */}
      <br />
      <br />
      <h1>I am a {level}</h1>
      {/* <button onClick={() => {
        dispatch({ type: "CHANGE_LEVEL", newValue: "Junior" });
      }
      }>Change Level</button> */}
      <br />
      <br />
      <button 
      // onClick={() => {
      //   dispatch({ type: "CHANGE_COUNT", newValue: Data.Count+1 });
      // }
      // }
      >Counter {Count}</button>
      <br />
      <br />
      {/* <div>
        <button onClick={() => {
        dispatch({ type: "CHANGE_THEME", newValue: "dark" });}}
        style={{ marginRight: "20px" }}>Dark</button>
        <button onClick={() => {
        dispatch({ type: "CHANGE_THEME", newValue: "light" });}}
        style={{ marginRight: "20px" }}>Light</button>
        <button onClick={() => {
        dispatch({ type: "CHANGE_THEME", newValue: "pink" });}}
        >Pink</button>
      </div>
      <div>
        <button onClick={() => {
        dispatch({ type: "CHANGE_THEME", newValue: Data.theme === "light" ? "dark" : "light"});}}
        style={{ marginTop: "30px" }}>
        {Data.theme === "light" ? <FaRegSun /> : <FaMoon />} 
        </button>
      </div> */}
      <button style={{ marginTop: "30px" }}><Link to="/Home">Go to Home</Link></button>
    </div>
  );
}
export default App;
