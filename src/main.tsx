import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import App from "./App";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
      <Toaster
        position="bottom-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: "#11151F",
            color: "#F7F8FA",
            border: "1px solid rgba(255,255,255,0.1)",
            fontFamily: "'Inter', sans-serif",
            fontSize: "14px",
          },
          success: { iconTheme: { primary: "#22D3EE", secondary: "#11151F" } },
          error: { iconTheme: { primary: "#FB7185", secondary: "#11151F" } },
        }}
      />
    </BrowserRouter>
  </React.StrictMode>
);
