import { StrictMode } from 'react'
import App from './App'
import './index.css'
import { BrowserRouter } from 'react-router'
import ReactDOM from "react-dom/client";
import "./index.css";
import AuthContextProvider from './Context/AuthContext';


ReactDOM.createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AuthContextProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </AuthContextProvider>
  </StrictMode>
);
