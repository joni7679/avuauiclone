import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const ThemeController = ({ children }) => {
    const location = useLocation();

    useEffect(() => {
        const root = document.documentElement;
        root.classList.remove("theme-healthcare");
        if (location.pathname === "/healthcare") {
            root.classList.add("theme-healthcare");
        }
    }, [location.pathname]);
    return children;
};

export default ThemeController;