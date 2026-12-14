// Application mobile Teranga Talents : le site complet (mêmes pages, mêmes
// données réelles), empaqueté avec Capacitor et branché sur le téléphone.
import "./base.css";
import "../../src/styles/globals.css";
import "./native.css";
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "../../src/context/AuthContext";
import { SavedProvider } from "../../src/context/SavedContext";
import { OrganizationProvider } from "../../src/context/OrganizationContext";
import { CommunityProvider } from "../../src/context/CommunityContext";
import App from "../../src/App";
import { initializeDevice } from "./native";

initializeDevice();

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <SavedProvider>
          <OrganizationProvider>
            <CommunityProvider>
              <App />
            </CommunityProvider>
          </OrganizationProvider>
        </SavedProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
