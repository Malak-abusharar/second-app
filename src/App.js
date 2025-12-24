import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./pages/Home";
import Basics from "./pages/Basics";
import Frame from "./pages/Frameworks";
import Tips from "./pages/Tips";
import { useContext } from "react";
import Data from "./context/Data";
const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
    errorElement: <h1>Not Found</h1>,
  },
  {
    path: "/Basics",
    element: <Basics />,
  },
  {
    path: "/Frameworks",
    element: <Frame />,
  },
  {
    path: "/Tips",
    element: <Tips />,
  },
]);
function App() {
  const { theme } = useContext(Data);

  return (
    <div className={`${theme}`}>
      <RouterProvider router={router} />;
    </div>
  );
}

export default App;
