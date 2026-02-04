import { useParams } from "react-router-dom";
import { products } from "../data/products";
import { useState } from "react";

export default function ProductDetail({ addToCart }) {
  const { id } = useParams();

  const all = Object.values(products).flat();
  const product = all.find(p => String(p.id) === id);

  const [size, setSize] = useState("M");

  if (!product) {
    return <h2 style={{ padding: 40 }}>Product not found</h2>;
  }

  return (
    <div className="detail">
      <img src={product.image} />

      <h2>{product.name}</h2>
      <h3>₹{product.price}</h3>

      <div className="sizes">
        {["S", "M", "L", "XL"].map(s => (
          <button
            key={s}
            className={size === s ? "active" : ""}
            onClick={() => setSize(s)}
          >
            {s}
          </button>
        ))}
      </div>

      <button onClick={() => addToCart(product, size)}>
        Add to Cart
      </button>
    </div>
  );
}
