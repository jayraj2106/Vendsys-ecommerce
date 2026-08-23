import "./ProductDetail.css";
import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getProduct } from "../../api/products";

function ProductDetail() {
    const { id } = useParams();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        getProduct(id)
            .then((data) => {
                setProduct(data);
                setLoading(false);
            })
            .catch((error) => {
                setError(error.message);
                setLoading(false);
            });
    }, [id]);

    if (loading) {
        return <p>Loading product...</p>;
    }

    if (error) {
        return <p>Error: {error}</p>;
    }

    return (
        <div className="container">

            <div className="product-detail">
                <img
                    src={product.image}
                    alt={product.name}
                />

                <h1>{product.name}</h1>

                <p>{product.description}</p>

                <p>₹{product.price}</p>

                <p>Stock: {product.stock}</p>
            </div>

            <div className="back-button">
                <Link to="/products">
                    Back to Products
                </Link>
            </div>

        </div>
    );
}

export default ProductDetail;