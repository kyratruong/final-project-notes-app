import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import { NotesProvider } from "./context/NotesContext.jsx";
import { ThemeProvider } from "./context/ThemeContext.jsx";
import "./index.css";

// The entry point for the notes app, setting up providers and rendering the main App component.

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <NotesProvider>
          <App />
        </NotesProvider>
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>
);
