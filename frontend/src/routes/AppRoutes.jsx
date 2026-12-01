import { BrowserRouter, Routes, Route } from "react-router-dom";

import Landing from "../pages/Landing/Landing";
import Login from "../pages/Login/Login";
import Signup from "../pages/Signup/Signup";
import Dashboard from "../pages/Dashboard/Dashboard";
import ProtectedRoute from "./ProtectedRoute";
import MainLayout from "../layouts/MainLayout";
import Preferences from "../pages/Preferences/Preferences";
import Today from "../pages/Today/Today";
import Weekly from "../pages/Weekly/Weekly";
import ImageRecipe from "../pages/ImageRecipe/ImageRecipe";


function AppRoutes() {

    return (
        <BrowserRouter>

            <Routes>

                <Route
                    path="/"
                    element={
                        <MainLayout>
                            <Landing />
                        </MainLayout>
                    }
                />

                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute>
                            <MainLayout>
                                <Dashboard />
                            </MainLayout>
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/preferences"
                    element={
                        <ProtectedRoute>
                            <MainLayout>
                                <Preferences />
                            </MainLayout>
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/today"
                    element={
                        <ProtectedRoute>
                            <MainLayout>
                                <Today />
                            </MainLayout>
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/weekly"
                    element={
                        <ProtectedRoute>
                            <MainLayout>
                                <Weekly />
                            </MainLayout>
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/image-recipe"
                    element={
                        <ProtectedRoute>
                            <MainLayout>
                                <ImageRecipe />
                            </MainLayout>
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/login"
                    element={<Login />}
                />

                <Route
                    path="/signup"
                    element={<Signup />}
                />

            </Routes>

        </BrowserRouter>
    );
}

export default AppRoutes;
