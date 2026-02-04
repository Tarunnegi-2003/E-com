import { useNavigate } from "react-router-dom";

export default function Cart({ cart, removeFromCart, updateQty }) {
  const navigate = useNavigate();

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  if (cart.length === 0) {
    return <h2 style={{ padding: "40px" }}>Cart is Empty 🛒</h2>;
  }

  return (
    <div className="cart-page">
      <h2>My Cart</h2>

      {cart.map(item => (
        <div className="cart-item" key={item.id}>
          <img src={item.image} />

          <div className="cart-info">
            <h4>{item.name}</h4>
            <p>₹{item.price}</p>

            <div className="qty">
              <button onClick={() => updateQty(item.id, "dec")}>-</button>
              <span>{item.qty}</span>
              <button onClick={() => updateQty(item.id, "inc")}>+</button>
            </div>

            <button
              className="remove"
              onClick={() => removeFromCart(item.id)}
            >
              Remove
            </button>
          </div>
        </div>
      ))}

      <div className="cart-total">
        <h3>Total: ₹{total}</h3>

        <button
          className="checkout-btn"
          onClick={() => navigate("/checkout")}
        >
          Checkout
        </button>
      </div>
    </div>
  );
}
