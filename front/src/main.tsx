import { StrictMode } from 'react'
import App from './App'
import './index.css'
import { BrowserRouter } from 'react-router'
import ReactDOM from "react-dom/client";
import "./index.css";
import AuthContextProvider from './Context/AuthContext';
import CartContextProvider from './Context/CartContext';


ReactDOM.createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AuthContextProvider>
      <CartContextProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </CartContextProvider>
    </AuthContextProvider>
  </StrictMode>
);
