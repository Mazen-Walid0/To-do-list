import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
// import Container from 'react-bootstrap/Container';
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.min.js";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* <BrowserRouter> */}
    {/* <Container> */}
    <div className="container">
      <App />
    </div>
    {/* </Container> */}
    {/* </BrowserRouter> */}
  </StrictMode>
);
