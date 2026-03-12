import React from "react";
import "../styles/Header.css";

function Header({ cartCount, toggleCart }) {
  return (
    <header className="header">

      <div className="header-container">

        <div className="header-content">

          {/* LEFT SIDE */}
          <div className="header-left">
            <h1 className="header-title">🛒 QuickCart</h1>

            <p className="header-subtitle">
              Your one-stop shop for everything
            </p>
          </div>

          {/* CART BUTTON */}
          <button
            className="cart-icon-btn"
            onClick={toggleCart}
          >
            🛍️

            {cartCount > 0 && (
              <span className="cart-badge">
                {cartCount}
              </span>
            )}

          </button>

        </div>

      </div>

    </header>
  );
}

export default Header;