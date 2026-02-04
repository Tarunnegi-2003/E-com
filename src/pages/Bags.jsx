import { products } from "../data/products";
import ProductCard from "../Components/ProductCard";

export default function Bags() {
  const bags = products?.bags || [];

  return (
    <div className="page">
      <h2 className="title">Bags</h2>

      <div className="product-grid">
        {bags.map(item => (
          <ProductCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}

