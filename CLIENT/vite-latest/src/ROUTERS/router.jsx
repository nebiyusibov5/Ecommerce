import { createBrowserRouter } from "react-router-dom";
import Mainlayout from "../layout/mainLayout/mainlayout";
import Home from "../pages/mainPages/home";
import About from "../pages/mainPages/about";
import Basket from "../pages/mainPages/basket";
import Wishlist from "../pages/mainPages/wishList";
import AdminLayout from "../layout/adminLayout/adminlayout";
import AdminPanel from "../pages/adminPages/adminPanel";
import Add from "../pages/adminPages/Add";
import Edit from "../pages/adminPages/Edit";
import Login from "../auth/Login";
import Register from "../auth/Register";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Mainlayout></Mainlayout>,
    children: [
      {
        index: true,
        element: <Home></Home>,
      },
      {
        path: "about",
        element: <About></About>,
      },
      {
        path: "basket",
        element: <Basket></Basket>,
      },
      {
        path: "wishlist",
        element: <Wishlist></Wishlist>,
      },
    ],
  },
  {
    path:"/adminpanel",
    element:<AdminLayout></AdminLayout>,
    children:[
    {
        index:true,
        element:<AdminPanel></AdminPanel>
    },
    {
        path:"/adminpanel/add",
        element:<Add></Add>
    },
    {
        path:"/adminpanel/edit/:id",
        element:<Edit></Edit>
    }
    ]
  },
  {
    path:"/register",
    element:<Register></Register>
  },
  {
    path:"/login",
    element:<Login></Login>
  }
]);
