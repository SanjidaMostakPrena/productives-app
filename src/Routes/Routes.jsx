// import { createBrowserRouter } from "react-router-dom";
// import MainLayout from "../Layouts/MainLayout"; 
// import Home from "../Pages/Home";
// import Apps from "../Pages/Apps";
// import Install from "../Pages/Install";

// const router = createBrowserRouter([
//   {
//     path: "/",
//     element: <MainLayout />, 
//     children: [
//       {
//         path: "/Home", 
//         element: <Home />,
//         loader:()=> fetch('./Appdata.json')
//       },
//       {
//         path: "/apps",
//         element: <Apps />,
//       },
//       {
//         path: "/installation",
//         element: <Install />,
//       },
//     ],
//   },
// ]);

// export default router;
import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../Layouts/MainLayout"; 
import Home from "../Pages/Home";
import Apps from "../Pages/Apps";
import Install from "../Pages/Install";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />, 
    children: [
      {
        path: "/home",
        element: <Home />,
       
      },
      {
        path: "/apps",
        element: <Apps />,
      },
      {
        path: "/installation",
        element: <Install />,
      },
    ],
  },
]);

export default router;
