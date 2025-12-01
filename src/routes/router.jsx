import { createBrowserRouter } from "react-router";
import HomeLayout from "../layouts/HomeLayout";
import CategoryNews from "../pages/CategoryNews";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import AuthLayout from "../layouts/AuthLayout";

const router = createBrowserRouter(
    [
        {
            path:"/",
            element: <HomeLayout></HomeLayout>,
            children: [
                {
                    path:"",
                    element:<Home></Home>,
                },
                {
                    path:"/category/:id",
                    element:<CategoryNews></CategoryNews>,
                    loader: () => fetch("/news.json")
                },
            ]
        },
        {
            path:"/auth",
            element: <AuthLayout></AuthLayout>,
            children: [
                {
                    path: "/auth/login",
               