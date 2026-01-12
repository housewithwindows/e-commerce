import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { AuthProvider } from "./authcontext.jsx";
import { LaptopProvider } from "./laptopcontext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <LaptopProvider>
        <App />
      </LaptopProvider>
    </AuthProvider>
  </StrictMode>
);

