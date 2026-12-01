import React from "react";
import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router-dom";
import App from "./App.jsx";
import "./index.css";

// HashRouter : pas de config serveur nécessaire (GitHub Pages, Netlify, etc.)
createRoot(document.getElementById("root")).render(
  <HashRouter>
    <App />
  </HashRouter>
);
