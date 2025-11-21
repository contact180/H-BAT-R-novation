import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

// Only log in development
const isDev = import.meta.env.DEV;

if (isDev) {
  console.log("🚀 Starting app...");
}

const rootElement = document.getElementById("root");
if (!rootElement) {
  console.error("❌ Root element not found!");
  throw new Error("Root element not found!");
}

if (isDev) {
  console.log("✅ Root element found, rendering app...");
}

try {
  createRoot(rootElement).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
  if (isDev) {
    console.log("✅ App rendered successfully!");
  }
} catch (error) {
  console.error("❌ Error rendering app:", error);
  rootElement.innerHTML = `
    <div style="padding: 20px; font-family: Arial; background: #fee; border: 2px solid #f00;">
      <h1 style="color: #c00;">Error Loading Application</h1>
      <p><strong>Error:</strong> ${error instanceof Error ? error.message : String(error)}</p>
      <p>Please check the browser console (F12) for more details.</p>
    </div>
  `;
}