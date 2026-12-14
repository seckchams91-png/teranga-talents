import "./styles/globals.css";
import React from "react";

import ReactDOM from "react-dom/client";

import { BrowserRouter, HashRouter } from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";

import { SavedProvider } from "./context/SavedContext";

import { OrganizationProvider } from "./context/OrganizationContext";

import App from "./App";

import { CommunityProvider } from "./context/CommunityContext";

const Router =
  window.location.protocol === "file:" ? HashRouter : BrowserRouter;

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Failed to find root element");
}

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <Router>
      <AuthProvider>
        <SavedProvider>
          <OrganizationProvider>
            <CommunityProvider>
              <App />
            </CommunityProvider>
          </OrganizationProvider>
        </SavedProvider>
      </AuthProvider>
    </Router>
  </React.StrictMode>,
);
