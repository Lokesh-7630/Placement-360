import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import { ThemeProvider } from "./context/ThemeContext.jsx";
import App from "./App.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <ThemeProvider>
            <BrowserRouter>
                <App />
                <Toaster
                    position="top-right"
                    toastOptions={{
                        duration: 3800,
                        style: {
                            background: "var(--bg-elevated)",
                            color: "var(--text-primary)",
                            border: "1px solid var(--border-default)",
                            borderRadius: "10px",
                            fontSize: "13px",
                            fontWeight: 500,
                            boxShadow: "var(--shadow-md)"
                        },
                        success: {
                            iconTheme: {
                                primary: "#34d3a4",
                                secondary: "#0b0e1a"
                            }
                        },
                        error: {
                            iconTheme: {
                                primary: "#f87171",
                                secondary: "#0b0e1a"
                            }
                        }
                    }}
                />
            </BrowserRouter>
        </ThemeProvider>
    </StrictMode>
);
