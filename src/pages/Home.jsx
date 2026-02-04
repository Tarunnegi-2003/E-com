import CategoryCard from "../Components/CategoryCard";

export default function Home() {
  return (
    <div className="category-grid">
   <CategoryCard
  title="Jeans"
  image="https://images.unsplash.com/photo-1542272604-787c3835535d"
/>

<CategoryCard
  title="Shirts"
  image="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"
/>

<CategoryCard
  title="Hoodies"
  image="https://images.unsplash.com/photo-1556821840-3a63f95609a7"
/>

<CategoryCard
  title="Shoes"
  image="https://images.unsplash.com/photo-1549298916-b41d501d3772"
/>

<CategoryCard
  title="Bags"
  image="https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f"
/>

    </div>
  );
}


