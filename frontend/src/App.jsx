import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Experts from "./pages/Experts";
import ExpertProfile from "./pages/ExpertProfile";
import KnowledgeFeed from "./pages/KnowledgeFeed";
import Admin from "./pages/Admin";
import Login from "./pages/Login";
import Logo from "./assets/logo.svg";

export default function App() {
  return (
    <div className="app">
      <header className="header">
        <div className="brand">
          <img src={Logo} alt="Expertise Platform" />
          <nav>
            <Link to="/">Home</Link>
            <Link to="/experts">Experts</Link>
            <Link to="/feed">Knowledge Feed</Link>
            <Link to="/admin">Admin</Link>
            <Link to="/login">Login</Link>
          </nav>
        </div>
      </header>
      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/experts" element={<Experts />} />
          <Route path="/experts/:id" element={<ExpertProfile />} />
          <Route path="/feed" element={<KnowledgeFeed />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </main>
      <footer className="footer">Demo app — seeded data only</footer>
    </div>
  );
}
