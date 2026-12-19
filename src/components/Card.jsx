
import "./Card.css";
import Button from "./Button";

function Card({
  image,
  title,
  description,
  category,
  actionText = "Learn More",
  onAction,
}) {
  return (
    <div className="card">
      {image && (
        <img src={image} alt={title} className="card-image" />
      )}

      <div className="card-content">
        {category && <span className="card-category">{category}</span>}

        <h3>{title}</h3>
        <p>{description}</p>

        {actionText && (
          <Button variant="primary" size="small" onClick={onAction}>
            {actionText}
          </Button>
        )}
      </div>
    </div>
  );
}

export default Card;
