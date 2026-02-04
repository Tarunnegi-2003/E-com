import ProductCard from "./ProductCard";

export default function CategoryCard({ title, items, addToCart }) {
  return (
    <div className="category-card">
      <h3>{title}</h3>

      <div className="inner-products">
        {items.slice(0, 4).map(item => (
          <ProductCard
            key={item.id}
            item={item}
            addToCart={addToCart}
          />
        ))}
      </div>
    </div>
  );
}

