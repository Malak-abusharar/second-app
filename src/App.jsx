import "./App.css";
function App() {
  let feild  = "React.js"
  const changeFeild = () => {
    console.log("hiiiiiiiiiiiiiiiii")
    feild  = "Angular"
  }
  
  return (
    <>
      <h1>My feild is {feild}</h1>
    <button onClick={changeFeild}>Change Feild</button>
    </>
  );
}

export default App;
