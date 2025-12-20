import {useContext } from "react";
import Data from "./context/Data";
export default function Home() {
  const {feild} = useContext(Data);
  return (
    <div>
      <h1>Home Page</h1>
      <h1>My feild is {feild}</h1>
    </div>
  )
}
