import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Navigation from "./components/Navigation";
import HomePage from "./components/HomePage";
import AnalyzerPage from "./components/AnalyzerPage";
import LoginPage from "./components/LoginPage";
import SignupPage from "./components/SignupPage";
import ResultsPage from "./components/ResultsPage";
import VerifyOTP from "./components/VerifyOTP";
import ProtectedRoute from "./components/ProtectedRoute";
import "./App.css";

function AppContent() {
  const location = useLocation();
  const hideNavigation = location.pathname === "/" || location.pathname === "/login" || location.pathname === "/signup" || location.pathname === "/verify-otp";

  return (
    <>
      {!hideNavigation && <Navigation />}
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/home" element={
          <ProtectedRoute>
            <HomePage />
          </ProtectedRoute>
        } />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/analyzer" element={
          <ProtectedRoute>
            <AnalyzerPage />
          </ProtectedRoute>
        } />
        <Route path="/results" element={
          <ProtectedRoute>
            <ResultsPage />
          </ProtectedRoute>
        } />
        <Route path="/verify-otp" element={<VerifyOTP />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
