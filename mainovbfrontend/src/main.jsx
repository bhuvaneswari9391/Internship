import React from "react";
import ReactDOM from "react-dom/client"; //  This is the missing import
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "bootstrap/dist/css/bootstrap.min.css"; //  Bootstrap import
import "bootstrap/dist/js/bootstrap.bundle.min.js"; // Bootstrap JS for interactive components
import "./index.css"; //  Our custom CSS with color variables
import "./App.css"; //  App-specific styles

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
