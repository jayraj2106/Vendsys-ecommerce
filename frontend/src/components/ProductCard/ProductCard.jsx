import "./ProductCard.css";
import { Link } from "react-router-dom";

function ProductCard({ product }) {
    return (
        <Link
            to={`/products/${product.id}`}
            className="product-card-link"
        >
            <article className="product-card">
                <img
                    src={product.image}
                    alt={product.name}
                />

                <div className="product-info">
                    <h2 className="product-name">
                        {product.name}
                    </h2>

                    <p className="product-desc">
                        {product.description}
                    </p>

                    <p className="product-price">
                        ₹{product.price}
                    </p>
                </div>
            </article>
        </Link>
    );
}

export default ProductCard;