import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginPage from "./components/LoginPage";
import DashboardPage from "./components/DashboardPage";
import ProtectedRoute from "./components/ProtectedRoute";
import './App.css';

function App() {
  // Simple state to track authentication
  const [isAuth, setAuth] = useState(false);

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/login"
          element={<LoginPage setAuth={setAuth} />}
        />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute isAuth={isAuth}>
              <DashboardPage />
            </ProtectedRoute>
          }
        />
        {/* Default to login page */}
        <Route path="*" element={<LoginPage setAuth={setAuth} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
