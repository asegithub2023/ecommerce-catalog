import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Product } from "../models/Product";
import { useCart } from "../context/CartContext";

const ProductDetails = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const { addToCart } = useCart();

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then(res => res.json())
      .then(data => setProduct(data));
  }, [id]);

  if (!product) return <h2 style={{ textAlign: "center" }}>Loading...</h2>;

  return (
    <div className="container">
      <div style={styles.wrapper}>
        <img src={product.image} alt={product.title} style={styles.image} />
        <div>
          <h2>{product.title}</h2>
          <p style={{ margin: "1rem 0" }}>{product.description}</p>
          <h3 style={{ marginBottom: "1rem" }}>${product.price}</h3>
          <button onClick={() => addToCart(product)}>Add to Cart</button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  wrapper: {
    display: "flex",
    gap: "2rem",
    background: "#fff",
    padding: "2rem",
    borderRadius: "12px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.08)"
  },
  image: {
    width: "300px",
    objectFit: "contain" as const
  }
};

export default ProductDetails;
