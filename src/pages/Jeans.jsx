import { products } from "../data/products";
import ProductCard from "../Components/ProductCard";

export default function Jeans() {
  return (
    <div className="page">
      <h2 className="title">Men's Jeans</h2>

      <div className="product-grid">
        {products.jeans.map(item => (
          <ProductCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}
