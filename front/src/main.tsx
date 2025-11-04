import { StrictMode } from 'react'
import App from './App'
import './index.css'
import { BrowserRouter } from 'react-router'
import ReactDOM from "react-dom/client";


ReactDOM.createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
