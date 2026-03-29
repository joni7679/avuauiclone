import App from "../App";
import Home from "../pages/Home";
import Healthcare from "../pages/Healthcare";
import { createBrowserRouter } from "react-router-dom";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <App />, 
        children: [
            { path: "/", element: <Home /> },
            { path: "/healthcare", element: <Healthcare /> },
        ],
    },
]);