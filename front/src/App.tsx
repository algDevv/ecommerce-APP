import { Routes, Route } from "react-router";
import "./index.css";
import Home from "./pages/Home/Home";
import Profil from "./pages/Profil/Profil";
import OrderPage from "./pages/Order";
import Login from "./pages/Login";
import RegisterPage from "./pages/RegisterPage";
import Checkout from "./pages/Checkout";
import Products from "./pages/Products";
import Product from "./pages/Product";
import Cart from "./pages/Cart";
import Contact from "./pages/Contact/Contact";
import ErrorPage from "./pages/ErrorPage";
import Story from "./pages/Story";

import AuthLayout from "./Layout/AuthLayout";
import MainHomeLayout from "./Layout/MainHomeLayout";
import { useState } from "react";
import ScrollToTop from "./components/ScrollToTop"; 
import PaymentSuccess from "./pages/PaymentSuccess";
import PaymentCancel from "./pages/PaymentCancel";

const App = () => {
  const [isValideMessage, setIsValideMessage] = useState(false);

  return (
    <>
      <ScrollToTop />
      <div className="relative">
        <Routes>
          <Route path="/" element={<MainHomeLayout />}>
            <Route index element={<Home />} />
            <Route path="profil" element={<Profil />} />
            <Route path="profil/order/:orderId" element={<OrderPage />} />
            <Route path="products" element={<Products />} />
            <Route path="products/:slug" element={<Product />} />
            <Route path="cart" element={<Cart />} />
            <Route path="contact" element={<Contact />} />
            <Route path="our-story" element={<Story />} />
          </Route>

          <Route path="/auth" element={<AuthLayout />}>
            <Route
              path="register"
              element={<RegisterPage setisAccCreated={setIsValideMessage} />}
            />
            <Route
              path="login"
              element={<Login isAccCreated={isValideMessage} />}
            />
          </Route>
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/payment-success" element={<PaymentSuccess />} />
          <Route path="/payment-cancel" element={<PaymentCancel />} />

          <Route path="/404" element={<ErrorPage />} />
        </Routes>
      </div>
    </>
  );
};

export default App;
