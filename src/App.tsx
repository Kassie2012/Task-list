import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { Container } from "react-bootstrap";
import NavBar from "./components/NavBar";
import AuthenticationGuard from "./components/AuthenticationGuard";
import CallbackPage from "./pages/CallbackPage";
import ErrorPage from "./pages/ErrorPage";
import { TaskProvider } from "./components/TaskContext";
import TaskDetailsPage from "./pages/TaskDetailsPage";
import TaskFormPage from "./pages/TaskFormPage";
import TaskDashboardPage from "./pages/TaskDashboardPage"
import Profile from "./pages/Profile";
import HomePage from "./pages/HomePage";
import TaskCreatePage from "../../archive/TaskCreatePage";

const App: React.FC = () => {
    return (
        <>
        <NavBar />
        <Container className="py-4">
            <TaskProvider>
                <Routes>
                    {/* Public*/}
                    <Route path="/callback" element={<CallbackPage />} />
                    <Route path="/error" element={<ErrorPage />} />

                    {/*Private*/}

                    <Route path="/" 
                        element={<AuthenticationGuard component={HomePage} />}
                    />
                    <Route path="/tasks" 
                        element={<AuthenticationGuard component={TaskDashboardPage} />}
                    />

                    <Route path="/tasks/new" 
                        element={<AuthenticationGuard component={TaskFormPage} />}
                    />

                    <Route path="/tasks/:id" 
                        element={<AuthenticationGuard component={TaskDetailsPage} />}
                    />

                    <Route path="/tasks/:id/edit" 
                        element={<AuthenticationGuard component={TaskFormPage} />}
                    />

                    <Route path="/profile"
                        element={<AuthenticationGuard component={Profile} />}

                        />

                    {/*Fallback*/}

                    <Route path="*" element={ <Navigate to="/" replace />} />


                </Routes>
            </TaskProvider>
        </Container>
        </>
    );
};

export default App;