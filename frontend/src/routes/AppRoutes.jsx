
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Landing from "../pages/Landing/Landing";
import Login from "../pages/Login/Login";
import Signup from "../pages/Signup/Signup";
import Dashboard from "../pages/Dashboard/Dashboard";
import Profile from "../pages/Profile/Profile";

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

                {/* Public Home Page */}
                <Route
                    path="/"
                    element={
                        <MainLayout showFooter>
                            <Landing />
                        </MainLayout>
                    }
                />

                {/* User Dashboard */}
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

                {/* User Profile */}
                <Route
                    path="/profile"
                    element={
                    <ProtectedRoute>
                        <MainLayout>
                            <Profile />
                        </MainLayout>
                    </ProtectedRoute>
                    }
                />

                {/* Food Preferences */}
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

                {/* Today's Meals */}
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

                {/* Weekly Planner */}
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

                {/* Recipe from Image */}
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

                {/* Authentication */}
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />

            </Routes>
        </BrowserRouter>
    );
}

export default AppRoutes;

