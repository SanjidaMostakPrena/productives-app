import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../Layouts/MainLayout"; 
import Home from "../Pages/Home";
import Apps from "../Pages/Allapp";
import Install from "../Pages/Install";
import ErrorPage from "../Pages/ErrorPage";
import AppDetails from "../Pages/AppDetails";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <ErrorPage />,  
    children: [
      {
            path: "Home",
        element: <Home />,
        
      },
      {
        path: "apps",
        element: <Apps />,
       
       
      },
      {
        path: "installation",
        element: <Install />,
      },
      {
        path: "app/:id",
        element: <AppDetails/>,
      },
      
    ],

  },
]);

export default router;
