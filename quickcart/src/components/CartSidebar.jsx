import "../styles/CartSidebar.css";

function CartSidebar({ cart, toggleCart, updateQuantity, removeFromCart }) {

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-sidebar">

      <div className="cart-header">
        <h2>Your Cart</h2>
        <button onClick={toggleCart}>X</button>
      </div>

      {cart.length === 0 && (
        <p>Your cart is empty</p>
      )}

      {cart.map(item => (

        <div key={item.id} className="cart-item">

          <img src={item.image} alt={item.name} />

          <div>
            <h4>{item.name}</h4>
            <p>${item.price}</p>

            <div className="quantity-controls">

              <button
                onClick={() =>
                  updateQuantity(item.id, item.quantity - 1)
                }
              >
                -
              </button>

              <span>{item.quantity}</span>

              <button
                onClick={() =>
                  updateQuantity(item.id, item.quantity + 1)
                }
              >
                +
              </button>

            </div>

            <button
              className="remove-btn"
              onClick={() => removeFromCart(item.id)}
            >
              Remove
            </button>

          </div>

        </div>

      ))}

      <h3>Total: ${totalPrice}</h3>

    </div>
  );
}

export default CartSidebar;