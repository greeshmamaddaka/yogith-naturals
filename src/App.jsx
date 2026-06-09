import { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages1/Home";
import Products from "./pages1/Products";
import Cart from "./pages1/Cart";
import Order from "./pages1/Order";
import Admin from "./pages1/Admin";

function App() {
  const [cart, setCart] =
    useState([]);

  // Add to Cart
  const addToCart = (
    product
  ) => {
    const existingItem =
      cart.find(
        (item) =>
          item.id ===
            product.id &&
          item
            .selectedSize
            ?.label ===
            product
              .selectedSize
              ?.label
      );

    if (existingItem) {
      setCart(
        cart.map(
          (item) =>
            item.id ===
              product.id &&
            item
              .selectedSize
              ?.label ===
              product
                .selectedSize
                ?.label
              ? {
                  ...item,
                  quantity:
                    item.quantity +
                    1,
                }
              : item
        )
      );
    } else {
      setCart([
        ...cart,
        {
          ...product,
          quantity: 1,
        },
      ]);
    }
  };

  // Increase Quantity
  const increaseQuantity =
    (
      id,
      sizeLabel
    ) => {
      setCart(
        cart.map(
          (item) =>
            item.id ===
              id &&
            item
              .selectedSize
              ?.label ===
              sizeLabel
              ? {
                  ...item,
                  quantity:
                    item.quantity +
                    1,
                }
              : item
        )
      );
    };

  // Decrease Quantity
  const decreaseQuantity =
    (
      id,
      sizeLabel
    ) => {
      setCart(
        cart
          .map(
            (item) =>
              item.id ===
                id &&
              item
                .selectedSize
                ?.label ===
                sizeLabel
                ? {
                    ...item,
                    quantity:
                      item.quantity -
                      1,
                  }
                : item
          )
          .filter(
            (item) =>
              item.quantity >
              0
          )
      );
    };

  return (
    <BrowserRouter>
      {/* Navbar */}
      <Navbar
        cart={cart}
      />

      {/* Pages */}
      <Routes>
        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/products"
          element={
            <Products
              addToCart={
                addToCart
              }
            />
          }
        />

        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              increaseQuantity={
                increaseQuantity
              }
              decreaseQuantity={
                decreaseQuantity
              }
            />
          }
        />

        <Route
          path="/order"
          element={
            <Order
              cart={cart}
            />
          }
        />

        <Route
          path="/yogith-owner-panel"
          element={
            <Admin />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;