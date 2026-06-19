import { useEffect, useState } from "react";
import api from "../services/api";
import Header from "../components/Header";

interface WishlistItem {
  _id: string;
  productId: string;
  title: string;
  image: string;
  price: number;
}

interface WishlistProps {
  cartCount: number;
  wishlistCount: number;
  refreshCounts: () => Promise<void>;
}

const user = JSON.parse(
  localStorage.getItem("user") || "{}"
);
const userId = user?.id || "";

const Wishlist = ({
  cartCount,
  wishlistCount,
  refreshCounts,
}: WishlistProps) => {
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);
  const [loading, setLoading] = useState(true);


  const fetchWishlist = async () => {
    if (!userId) return;
    try {
      const res = await api.get(`/wishlist/${userId}`);
      setWishlist(Array.isArray(res.data?.wishlist) ? res.data.wishlist : []);
    } catch (error) {
      console.error("Wishlist fetch error:", error);
      setWishlist([]);
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    let isMounted = true;

    const loadWishlist = async () => {
      if (!userId) return;
      try {
        const res = await api.get(`/wishlist/${userId}`);

        if (!isMounted) return;

        setWishlist(Array.isArray(res.data?.wishlist) ? res.data.wishlist : []);
      } catch (error) {
        console.error("Wishlist fetch error:", error);
        if (isMounted) {
          setWishlist([]);
        }
      } finally {
        if (isMounted) {

          setLoading(false);
        }
      }
    };

    loadWishlist();

    return () => {
      isMounted = false;
    };
  }, []);


  const removeItem = async (id: string) => {
    try {
      await api.delete(`/wishlist/${id}`);

      await fetchWishlist();
      await refreshCounts();
    } catch (error) {
      console.error("Remove error:", error);
    }
  };

  if (loading) {
    return <h2 style={{ padding: 20 }}>Loading wishlist...</h2>;
  }

  return (
    <>
      <Header cartCount={cartCount} wishlistCount={wishlistCount} />

      <div
        style={{
          background: "#f1f3f6",
          minHeight: "100vh",
          padding: 20,
        }}
      >
        <h2 style={{ marginBottom: 15 }}>❤️ My Wishlist</h2>

        {wishlist.length === 0 ? (
          <div
            style={{
              background: "#fff",
              padding: 30,
              borderRadius: 10,
              textAlign: "center",
              fontSize: 18,
            }}
          >
            Your wishlist is empty
          </div>
        ) : (
          wishlist.map((item) => (
            <div
              key={item._id}
              style={{
                display: "flex",
                background: "#fff",
                padding: 20,
                marginBottom: 15,
                borderRadius: 10,
                boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
              }}
            >

              <img
                src={item.image}
                style={{
                  width: 120,
                  height: 120,
                  objectFit: "contain",
                }}
              />


              <div style={{ flex: 1, paddingLeft: 20 }}>
                <h3 style={{ fontSize: 16 }}>{item.title}</h3>

                <p style={{ color: "#388e3c" }}>⭐ 4.3 Rating</p>

                <h3 style={{ marginTop: 5 }}>₹{item.price}</h3>

                <div style={{ display: "flex", gap: 15, marginTop: 10 }}>
                  <button
                    onClick={() => removeItem(item._id)}
                    style={{
                      color: "red",
                      border: "none",
                      background: "none",
                      cursor: "pointer",
                    }}
                  >
                    Remove
                  </button>

                  <button
                    style={{
                      color: "#2874f0",
                      border: "none",
                      background: "none",
                      cursor: "pointer",
                    }}
                  >
                    Move to Cart
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </>
  );
};

export default Wishlist;