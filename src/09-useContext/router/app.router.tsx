import { createBrowserRouter, Navigate } from "react-router";
import { AboutPage } from "../pages/about/AboutPage";
import { ProfilePage } from "../pages/profile/ProfilePage";
import { LoginPage } from "../pages/auth/LoginPage";
import { PrivateRoute } from "./PrivateRoute";

export const appRouter = createBrowserRouter([
    {
        path: "/",
        element: <AboutPage />,
    },
    {
        path: "/profile",
        // element: <ProfilePage />, // Publica
        element: <PrivateRoute element={<ProfilePage />} />, // Privada
    },
    {
        path: "/login",
        element: <LoginPage />,
    },
    {
        path: "*",
        element: <Navigate to={'/'} />
        // Navigate es para redireccionar a home en caso de no encontrar una ruta
        // ej. http://localhost:5173/login23223 -> lo manda a AboutPage nuevamente
    }
]);