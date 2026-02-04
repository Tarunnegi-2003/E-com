export default function Checkout({ cart }) {
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div className="checkout-page">
      <div className="checkout-left">
        <h2>Delivery Address</h2>

        <input placeholder="Full Name" />
        <input placeholder="Mobile Number" />
        <input placeholder="Address" />
        <input placeholder="City" />
        <input placeholder="Pincode" />

        <h2>Payment</h2>
        <label><input type="radio" /> Cash on Delivery</label>
        <label><input type="radio" /> UPI / Card</label>
      </div>

      <div className="checkout-right">
        <h3>Price Details</h3>

        {cart.map(item => (
          <p key={item.id}>
            {item.name} × {item.qty}
            <span>₹{item.price * item.qty}</span>
          </p>
        ))}

        <hr />
        <h3>Total: ₹{total}</h3>

        <button className="place-order">
          Place Order
        </button>
      </div>
    </div>
  );
}
