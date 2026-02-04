import { products } from "../data/products";
import ProductCard from "../Components/ProductCard";

export default function Shoes() {
  return (
    <div className="page">
      <h2 className="title">Shoes</h2>
      <div className="product-grid">
        {products.shoes.map(item => (
          <ProductCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}
