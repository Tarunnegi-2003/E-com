import { Routes, Route } from "react-router-dom";
import { useState } from "react";

import Navbar from "./Components/Navbar";
import Home from "./pages/Home";
import CategoryPage from "./pages/CategoryPage";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
export default function App() {
  const [cart, setCart] = useState([]);

  // ✅ ADD TO CART
  const addToCart = (product, size) => {
    const exist = cart.find(
      item => item.id === product.id && item.size === size
    );

    if (exist) {
      setCart(
        cart.map(item =>
          item.id === product.id && item.size === size
            ? { ...item, qty: item.qty + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, size, qty: 1 }]);
    }
  };

  // ❌ REMOVE
  const removeFromCart = id => {
    setCart(cart.filter(item => item.id !== id));
  };

  // ➕➖ QTY
  const updateQty = (id, type) => {
    setCart(
      cart.map(item =>
        item.id === id
          ? {
              ...item,
              qty: type === "inc" ? item.qty + 1 : Math.max(1, item.qty - 1)
            }
          : item
      )
    );
  };

  return (
    <>
      <Navbar cartCount={cart.length} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/category/:name"
          element={<CategoryPage addToCart={addToCart} />}
        />
<Route
  path="/product/:id"
  element={<ProductDetail addToCart={addToCart} />}
/>
 <Route path="/login" element={<Login />} />

        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              removeFromCart={removeFromCart}
              updateQty={updateQty}
              
            />
            
          }
        />
      </Routes>
    </>
  );
}
