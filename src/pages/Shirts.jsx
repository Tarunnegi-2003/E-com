import { products } from "../data/products";
import ProductCard from "../Components/ProductCard";

export default function Shirts() {
  return (
    <div className="page">
      <h2 className="title">Men's Shirts</h2>

      <div className="product-grid">
        {products.shirts.map((item) => (
          <ProductCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}
