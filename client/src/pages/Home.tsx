import { useEffect, useState } from "react";
import Header from "../components/Header";
import Banner from "../components/Banner";
import Categories from "../components/Categories";
import ProductCard from "../components/ProductCard";
import Footer from "../components/Footer";

import { Product } from "../types/Product";
import { Category } from "../types/Category";

import { getProducts } from "../services/productService";
import { getCategories } from "../services/categoryService";
import api from "../services/api";

interface HomeProps {
  cartCount: number;
  wishlistCount: number;
  refreshCounts: () => Promise<void>;
}

const user = JSON.parse(
  localStorage.getItem("user") || "{}"
);
const userId = user?.id || "";

const Home = ({ cartCount, wishlistCount, refreshCounts }: HomeProps) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchText, setSearchText] = useState("");
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState("");

  useEffect(() => {
    const loadData = async () => {
      try {
        const productsData = await getProducts();
        const categoriesData = await getCategories();


        if (Array.isArray(productsData)) {
          setProducts(productsData);
        }

        if (Array.isArray(categoriesData)) {
          const categoryList = categoriesData.filter(
            (category: Category) =>
              category.name.toLowerCase() !== "all"
          );

          setCategories(categoryList);
        }
      } catch (error) {
        console.log("Error:", error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const showToast = (message: string) => {
    setToast(message);


    setTimeout(() => {
      setToast("");
    }, 2000);


  };

  const getProductId = (product: Product) => {
    return String(product._id || product.id || "");
  };

  const handleAddToCart = async (product: Product) => {
    if (!userId) {
      showToast("Please login first");
      return;
    }
    try {
      await api.post("/cart", {
        userId,
        productId: getProductId(product),
        title: product.title,
        image: product.image,
        price: product.price,
        quantity: 1,
      });

      await refreshCounts();

      showToast("🛒 Added to cart");
    } catch (error) {
      console.log(error);
      showToast("Failed to add cart");
    }
  };

  const handleWishlist = async (product: Product) => {
    if (!userId) {
      showToast("Please login first");
      return;
    }
    try {
      await api.post("/wishlist", {
        userId,
        productId: getProductId(product),
        title: product.title,
        image: product.image,
        price: product.price,
      });


      await refreshCounts();

      showToast("❤️ Added to wishlist");
    } catch (error) {
      console.log(error);
    }
  };

  const filteredProducts = products.filter((product) => {
    const title = (product.title || "").toLowerCase();
    const category = (product.category || "").toLowerCase();


    const categoryMatch =
      selectedCategory === "all" ||
      category === selectedCategory.toLowerCase();

    const searchMatch = title.includes(
      searchText.toLowerCase()
    );

    return categoryMatch && searchMatch;


  });

  if (loading) {
    return (
      <div
        style={{
          textAlign: "center",
          marginTop: "100px",
          fontSize: "20px",
        }}
      >
        Loading... </div>
    );
  }

  return (
    <div
      style={{
        background: "#f1f3f6",
        minHeight: "100vh",
      }}
    > <Header
        cartCount={cartCount}
        wishlistCount={wishlistCount}
        searchText={searchText}
        setSearchText={setSearchText}
      />
      {toast && (
        <div
          style={{
            position: "fixed",
            top: 20,
            right: 20,
            background: "#111",
            color: "#fff",
            padding: "12px",
            borderRadius: "8px",
            zIndex: 9999,
          }}
        >
          {toast}
        </div>
      )}

      <Categories
        categories={categories}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />

      <Banner />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(5, 1fr)",
          gap: "15px",
          padding: "20px",
        }}
      >
        {filteredProducts.length === 0 ? (
          <h3>No Products Found</h3>
        ) : (
          filteredProducts.map((product) => (
            <div
              key={getProductId(product)}
              style={{
                background: "#fff",
                padding: "10px",
                borderRadius: "10px",
              }}
            >
              <ProductCard
                product={product}
                onAddToCart={() =>
                  handleAddToCart(product)
                }
                onWishlist={() =>
                  handleWishlist(product)
                }
              />
            </div>
          ))
        )}
      </div>

      <Footer />
    </div>


  );
};

export default Home;
