import { Routes, Route } from "react-router";
import "./index.css";
import Home from "./pages/Home";
import Profil from "./pages/Profil";
import Order from "./pages/Order";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Checkout from "./pages/Checkout";
import Products from "./pages/Products";
import Product from "./pages/Product";
import Cart from "./pages/Cart";
import Contact from "./pages/Contact";
import ErrorPage from "./pages/ErrorPage";
import Story from "./pages/Story";


import AuthLayout from "./Layout/AuthLayout";
import MainHomeLayout from "./Layout/MainHomeLayout";

const App = () => {
  return (
    <>
      <Routes>
        
        <Route path="/" element={<MainHomeLayout />}>
          <Route index element={<Home />} />
          <Route path="profil" element={<Profil />} />
          <Route path="profil/order/:orderId" element={<Order/>} />
          <Route path="products" element={<Products />} />
          <Route path="products/:slug" element={<Product />} />
          <Route path="cart" element={<Cart />} />
          <Route path="contact" element={<Contact />} />
          <Route path="our-story" element={<Story />} />
        </Route>

        <Route path="/auth" element={<AuthLayout />}>
          <Route path="register" element={<Register />} />
          <Route path="login" element={<Login />} />
        </Route>

        <Route path="/checkout" element={<Checkout />} />

        <Route path="/404" element={<ErrorPage />} />
      </Routes>
    </>
  );
};

export default App;
