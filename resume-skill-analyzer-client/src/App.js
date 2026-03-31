import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Navigation from "./components/Navigation";
import HomePage from "./components/HomePage";
import AnalyzerPage from "./components/AnalyzerPage";
import LoginPage from "./components/LoginPage";
import SignupPage from "./components/SignupPage";
import ResultsPage from "./components/ResultsPage";
import "./App.css";

function AppContent() {
  const location = useLocation();
  const hideNavigation = location.pathname === "/login" || location.pathname === "/signup";

  return (
    <>
      {!hideNavigation && <Navigation />}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/analyzer" element={<AnalyzerPage />} />
        <Route path="/results" element={<ResultsPage />} />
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
