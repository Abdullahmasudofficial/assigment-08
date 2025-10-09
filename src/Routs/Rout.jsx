import { createBrowserRouter } from "react-router";
import Home from "../Pages/Home";
import Apps from "../Pages/Apps";
import MainLayouts from "../Layouts/MainLayouts";
import Installation from "../Pages/Installation";
import ErrorPages from "../Pages/ErrorPages";
import Drescription from "../Pages/Drescription";
import AppError from "../Pages/AppError";

const router=createBrowserRouter([

{
    path:'/',
    Component:  MainLayouts ,
    children:[
    {
        index: true,
        // loader: () => fetch("/appsData.json"),
        Component: Home
      },
      {
        path: '/home',
        // loader: () => fetch("/appsData.json").then(res => res.json()),
        Component: Home
      },
    {
        path:'/apps',
        Component:Apps
    }
    ,
    {
        path:'/installation',
        Component:Installation 
    },
    {

        path:'/drescription/:id',
        Component: Drescription
    },
    {
        path:'*',
        Component: ErrorPages

    }
    ]
}



])

export default router