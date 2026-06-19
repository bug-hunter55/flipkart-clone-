import { useEffect, useState } from "react";
import { getProducts } from "../services/productService";
import { Product } from "../types/Product";

const Products = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (error) {
        console.error("Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) return <h2>Loading...</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Products</h1>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }}>
        {products.map((product) => (
          <div key={product._id} style={{ border: "1px solid #ccc", padding: "10px" }}>
            <img src={product.image} alt={product.title} width="100%" />
            <h3>{product.title}</h3>
            <p>₹ {product.price}</p>
            <p>{product.category}</p>
            <p>⭐ {product.rating}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;