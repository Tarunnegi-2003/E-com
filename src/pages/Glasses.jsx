import { products } from "../data/products";
import ProductCard from "../Components/ProductCard";

export default function Glasses() {
  return (
    <div className="page">
      <h2 className="title">Glasses</h2>
      <div className="product-grid">
        {products.glasses.map(item => (
          <ProductCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}
