import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";

type Product = {
  _id?: string;
  id?: string;
  title?: string;
  price?: number;
  image?: string;
  description?: string;
  specifications?: string[];
};

type Props = {
  refreshCounts?: () => void;
};

const ProductDetails = ({ refreshCounts }: Props) => {
  const { id } = useParams();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);


  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);

        const res = await api.get(`/products/${id}`);


        const data =
          res?.data?.product ||
          res?.data?.data ||
          res?.data;

        setProduct(data);
      } catch (err) {
        console.error("Product fetch error:", err);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchProduct();
  }, [id]);


  const productId = product?._id || product?.id;


  const handleAddToCart = async () => {
    try {
      if (!productId) {
        console.log("❌ Missing Product ID:", product);
        alert("Product ID not found");
        return;
      }

      await api.post("/cart", {
        productId: productId,
      });

      refreshCounts?.();

      alert("🛒 Added to cart successfully!");
    } catch (error) {
      console.error("Cart error:", error);
      alert("Failed to add to cart");
    }
  };


  const handleAddToWishlist = async () => {
    try {
      if (!productId) {
        console.log("❌ Missing Product ID:", product);
        alert("Product ID not found");
        return;
      }

      await api.post("/wishlist", {
        productId: productId,
      });

      refreshCounts?.();

      alert("❤️ Added to wishlist successfully!");
    } catch (error) {
      console.error("Wishlist error:", error);
      alert("Failed to add to wishlist");
    }
  };


  if (loading) return <h2 style={{ textAlign: "center" }}>Loading...</h2>;

  if (!product) return <h2 style={{ textAlign: "center" }}>Product not found</h2>;


  const title = product.title || "Product Name";
  const price = Number(product.price || 0);
  const image = product.image || "https://via.placeholder.com/300";
  const description =
    product.description || "No description available";

  const specs =
    product.specifications && product.specifications.length > 0
      ? product.specifications
      : ["No specifications available"];

  const discountedPrice = price > 0 ? Math.round(price * 0.85) : 0;

  return (
    <div style={{ display: "flex", gap: "40px", padding: "30px" }}>


      <div style={{ flex: 1 }}>
        <img
          src={image}
          alt={title}
          style={{
            width: "100%",
            maxWidth: "400px",
            borderRadius: "10px",
          }}
        />
      </div>


      <div style={{ flex: 2 }}>

        <h2>{title}</h2>


        <h1>₹{discountedPrice}</h1>
        <p style={{ textDecoration: "line-through", color: "gray" }}>
          ₹{price}
        </p>

        <p style={{ color: "green" }}>
          Save ₹{price - discountedPrice}
        </p>


        <div style={{ marginTop: "15px" }}>
          <h3>Description</h3>
          <p>{description}</p>
        </div>


        <div style={{ marginTop: "15px" }}>
          <h3>Specifications</h3>
          <ul>
            {specs.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>


        <div style={{ display: "flex", gap: "15px", marginTop: "25px" }}>

          <button
            onClick={handleAddToCart}
            style={{
              background: "#ff9f00",
              color: "#fff",
              padding: "12px 18px",
              border: "none",
              cursor: "pointer",
              fontWeight: "bold",
              borderRadius: "6px",
            }}
          >
            🛒 Add to Cart
          </button>

          <button
            onClick={handleAddToWishlist}
            style={{
              background: "#e91e63",
              color: "#fff",
              padding: "12px 18px",
              border: "none",
              cursor: "pointer",
              fontWeight: "bold",
              borderRadius: "6px",
            }}
          >
            ❤️ Wishlist
          </button>

        </div>

      </div>
    </div>
  );
};

export default ProductDetails;