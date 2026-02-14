import { Link } from "react-router-dom";
import CategoryNavigator from "./CategoryNavigator";

const ProductCard = (product) => {
  return (
    <div className="card h-100 shadow-sm border-0 hover-lift">
      <div className="position-relative" style={{ height: "250px", overflow: "hidden" }}>
        <img
          src={"http://localhost:8000/api/product/" + product.item.imageName}
          className="card-img-top w-100 h-100"
          alt={product.item.title}
          style={{ objectFit: "contain", padding: "1rem" }}
        />
        <div className="position-absolute top-0 end-0 p-2">
          <span className="badge bg-danger rounded-pill">
            Stock: {product.item.quantity}
          </span>
        </div>
      </div>

      <div className="card-body d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <h5 className="card-title fw-bold text-dark mb-0 text-truncate" style={{ maxWidth: "70%" }} title={product.item.title}>
            {product.item.title}
          </h5>
          <h5 className="text-success fw-bold">
            &#8377;{product.item.price}
          </h5>
        </div>

        <div className="mb-3">
          <CategoryNavigator
            item={{
              id: product.item.category.id,
              title: product.item.category.title,
            }}
          />
        </div>

        <p className="card-text text-muted small flex-grow-1" style={{ display: '-webkit-box', WebkitLineClamp: '2', WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {product.item.description}
        </p>

        <div className="mt-3">
          <Link
            to={`/product/${product.item.id}/category/${product.item.category.id}`}
            className="btn btn-primary-custom w-100 shadow-sm"
          >
            Add to Cart
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
