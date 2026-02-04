import { products } from "../data/products";
import ProductCard from "../Components/ProductCard";

export default function Jackets() {
  return (
    <div className="page">
      <h2 className="title">Jackets</h2>
      <div className="product-grid">
        {products.jackets.map(item => (
          <ProductCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}
