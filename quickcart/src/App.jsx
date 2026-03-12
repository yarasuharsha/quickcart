import { useState } from "react";
import Header from "./components/Header";
import ProductList from "./components/ProductList";
import CartSidebar from "./components/CartSidebar";
import { products } from "./data/product";
import "./styles/App.css";

function App() {

  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // ADD TO CART
  const addToCart = (product) => {

    const existingItem = cart.find(item => item.id === product.id);

    if (existingItem) {
      setCart(
        cart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }

  };

  // REMOVE ITEM
  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  // UPDATE QUANTITY
  const updateQuantity = (id, quantity) => {

    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }

    setCart(
      cart.map(item =>
        item.id === id
          ? { ...item, quantity }
          : item
      )
    );
  };

  // TOGGLE CART
  const toggleCart = () => {
    setIsCartOpen(!isCartOpen);
  };

  // TOTAL ITEMS COUNT
  const cartItemCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <div className="app">

      <Header
        cartCount={cartItemCount}
        toggleCart={toggleCart}
      />

      <main className="main-content">
        <ProductList
          products={products}
          onAddToCart={addToCart}
        />
      </main>

      {/* CART SIDEBAR */}
      {isCartOpen && (
        <CartSidebar
          cart={cart}
          toggleCart={toggleCart}
          updateQuantity={updateQuantity}
          removeFromCart={removeFromCart}
        />
      )}

    </div>
  );
}

export default App;