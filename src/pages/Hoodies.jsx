import { products } from "../data/products";
import ProductCard from "../Components/ProductCard";

export default function Hoodies() {
  return (
    <div className="page">
      <h2 className="title">Men's Hoodies</h2>

      <div className="product-grid">
        {products.hoodies.map((item) => (
          <ProductCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  )};