import { Link } from "react-router-dom";

export default function CategoryCard({ title, image }) {
  return (
    <Link to={`/category/${title.toLowerCase()}`} className="category-card">
      <div className="img-box">
        <img src={image} alt={title} />
      </div>
      <h3>{title}</h3>
    </Link>
  );
}
