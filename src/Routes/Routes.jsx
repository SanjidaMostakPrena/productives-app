import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../Layouts/MainLayout"; 
import Home from "../Pages/Home";
import Apps from "../Pages/Allapp";
import Install from "../Pages/Install";
import ErrorPage from "../Pages/ErrorPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <ErrorPage />,  
    children: [
      {
            path: "Home",
        element: <Home />,
        loader: () => fetch("./Appdata.json"),
      },
      {
        path: "apps",
        element: <Apps />,
        loader: () => fetch("./Appdata.json")
       
      },
      {
        path: "installation",
        element: <Install />,
      },
    ],
  },
]);

export default router;
