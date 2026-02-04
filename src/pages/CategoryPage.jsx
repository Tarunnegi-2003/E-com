import { useParams, useNavigate } from "react-router-dom";
import { products } from "../data/products";

export default function CategoryPage() {
  const { name } = useParams();
  const navigate = useNavigate();

  return (
    <div className="products-grid">
      {products[name].map(item => (
        <div
          key={item.id}
          className="product-card"
          onClick={() => navigate(`/product/${item.id}`)}
        >
          <img src={item.image} />
          <h4>{item.name}</h4>
          <p>₹{item.price}</p>
        </div>
      ))}
    </div>
  );
}
