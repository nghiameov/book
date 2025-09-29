import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import ProductDetail from "./pages/ProductDetail";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Review from "./pages/Review";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import Cart from "./pages/Cart";
import Products from "./pages/Products";
import CategoryProduct from "./pages/CategoryProduct";
import BlogCategory from "./pages/BlogCategory";
import BlogDetail from "./pages/BlogDetail";
import Account from "./pages/Account";
import MyOrder from "./pages/MyOrder";
import UpdateAccount from "./pages/UpdateAccount";
import { PrivateRoutes } from "./routing/PrivateRoutes";
import Checkout from "./pages/Checkout";
import CheckoutSuccess from "./pages/CheckoutSuccess";
import ItemsSearch from "./pages/ItemsSearch";
import MyOrderDetail from "./pages/MyOrderDetail";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="product/:id" element={<ProductDetail />} />
          <Route path="contact" element={<Contact />} />
          <Route path="review" element={<Review />} />
          <Route path="cart" element={<Cart />} />
          <Route path="product" element={<Products />} />
          <Route path="search" element={<ItemsSearch />} />
          <Route path="category-product" element={<CategoryProduct />} />
          <Route path="blog" element={<BlogCategory />} />
          <Route path="blog/:id" element={<BlogDetail />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          <Route
            path="checkout"
            element={
              <PrivateRoutes>
                <Checkout />
              </PrivateRoutes>
            }
          />
          <Route
            path="checkout-success"
            element={
              <PrivateRoutes>
                <CheckoutSuccess />
              </PrivateRoutes>
            }
          />
          <Route
            path="my-order"
            element={
              <PrivateRoutes>
                <MyOrder />
              </PrivateRoutes>
            }
          />
          <Route
            path="my-order/order-detail/:id"
            element={
              <PrivateRoutes>
                <MyOrderDetail />
              </PrivateRoutes>
            }
          />
          <Route
            path="account"
            element={
              <PrivateRoutes>
                <Account />
              </PrivateRoutes>
            }
          />
          <Route
            path="update-account"
            element={
              <PrivateRoutes>
                <UpdateAccount />
              </PrivateRoutes>
            }
          />

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
