import { useEffect, useState } from "react";
import api from "../services/api";
import Header from "../components/Header";

interface CartItem {
  _id: string;
  productId: string;
  title: string;
  image: string;
  price: number;
  quantity: number;
}

interface CartProps {
  cartCount: number;
  wishlistCount: number;
  refreshCounts: () => Promise<void>;
}
const user = JSON.parse(
  localStorage.getItem("user") || "{}"
);
const userId = user?.id || "";
const Cart = ({ cartCount, wishlistCount, refreshCounts }: CartProps) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCart = async () => {
      if (!userId) return;
      try {
        const res = await api.get(`/cart/${userId}`);
        setCart(res.data?.cart ?? []);
      } catch {
        setCart([]);
      } finally {
        setLoading(false);
      }
    };

    fetchCart();
  }, []);

  const updateQty = async (item: CartItem, type: "inc" | "dec") => {
    if (!userId) return;
    await api.post("/cart", {
      userId,
      productId: item.productId,
      title: item.title,
      image: item.image,
      price: item.price,
      quantity: type === "inc" ? 1 : -1,
    });

    const res = await api.get(`/cart/${userId}`);
    setCart(res.data?.cart ?? []);
    await refreshCounts();
  };

  const removeItem = async (id: string) => {
    if (!userId) return;
    await api.delete(`/cart/${id}`);
    const res = await api.get(`/cart/${userId}`);
    setCart(res.data?.cart ?? []);
    await refreshCounts();
  };


  const totalMRP = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const discount = Math.round(totalMRP * 0.1);
  const platformFee = cart.length ? 49 : 0;
  const total = totalMRP - discount + platformFee;

  if (loading) {
    return (
      <div style={{ padding: 20, fontSize: 18 }}>Loading cart...</div>
    );
  }

  return (
    <>
      <Header cartCount={cartCount} wishlistCount={wishlistCount} />

      <div
        style={{
          display: "flex",
          gap: "20px",
          padding: "20px",
          background: "#f1f3f6",
          minHeight: "100vh",
        }}
      >

        <div style={{ flex: 3 }}>
          <h2 style={{ marginBottom: 15, fontWeight: 600 }}>
            🛒 My Cart ({cart.length})
          </h2>

          {cart.length === 0 ? (
            <div
              style={{
                background: "#fff",
                padding: 30,
                borderRadius: 10,
                textAlign: "center",
                fontSize: 18,
              }}
            >
              Your cart is empty
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item._id}
                style={{
                  display: "flex",
                  background: "#fff",
                  padding: 20,
                  marginBottom: 15,
                  borderRadius: 10,
                  boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                  transition: "0.2s",
                }}
              >

                <div style={{ width: 140, textAlign: "center" }}>
                  <img
                    src={item.image}
                    style={{
                      width: 100,
                      height: 100,
                      objectFit: "contain",
                    }}
                  />


                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginTop: 10,
                      border: "1px solid #ddd",
                      borderRadius: 4,
                      overflow: "hidden",
                      width: "fit-content",
                      marginInline: "auto",
                    }}
                  >
                    <button
                      onClick={() => updateQty(item, "dec")}
                      style={{
                        padding: "5px 10px",
                        border: "none",
                        background: "#f0f0f0",
                        cursor: "pointer",
                      }}
                    >
                      -
                    </button>

                    <span style={{ padding: "5px 12px" }}>
                      {item.quantity}
                    </span>

                    <button
                      onClick={() => updateQty(item, "inc")}
                      style={{
                        padding: "5px 10px",
                        border: "none",
                        background: "#f0f0f0",
                        cursor: "pointer",
                      }}
                    >
                      +
                    </button>
                  </div>
                </div>


                <div style={{ flex: 1, paddingLeft: 20 }}>
                  <h3 style={{ fontSize: 16, marginBottom: 5 }}>
                    {item.title}
                  </h3>

                  <p style={{ color: "#388e3c", marginBottom: 5 }}>
                    ⭐ 4.3 (1,200 reviews)
                  </p>

                  <p
                    style={{
                      fontSize: 20,
                      fontWeight: 600,
                      marginBottom: 10,
                    }}
                  >
                    ₹{item.price * item.quantity}
                  </p>

                  <p style={{ color: "#666", fontSize: 13 }}>
                    Delivery in 2–3 days | Free shipping eligible
                  </p>


                  <div
                    style={{
                      display: "flex",
                      gap: 15,
                      marginTop: 12,
                      fontSize: 14,
                    }}
                  >
                    <button
                      onClick={() => removeItem(item._id)}
                      style={{
                        border: "none",
                        background: "none",
                        color: "#2874f0",
                        cursor: "pointer",
                      }}
                    >
                      Remove
                    </button>

                    <button
                      style={{
                        border: "none",
                        background: "none",
                        color: "#2874f0",
                        cursor: "pointer",
                      }}
                    >
                      Save for later
                    </button>

                    <button
                      style={{
                        background: "#fb641b",
                        color: "#fff",
                        border: "none",
                        padding: "6px 14px",
                        borderRadius: 4,
                        cursor: "pointer",
                      }}
                    >
                      Buy Now
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>


        <div
          style={{
            flex: 1,
            position: "sticky",
            top: 20,
            height: "fit-content",
          }}
        >
          <div
            style={{
              background: "#fff",
              padding: 20,
              borderRadius: 10,
              boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
            }}
          >
            <h3 style={{ marginBottom: 10 }}>Price Details</h3>

            <hr />

            <div style={{ marginTop: 10 }}>
              <div style={row}>
                <span>Price ({cart.length})</span>
                <span>₹{totalMRP}</span>
              </div>

              <div style={row}>
                <span>Discount</span>
                <span style={{ color: "green" }}>-₹{discount}</span>
              </div>

              <div style={row}>
                <span>Platform Fee</span>
                <span>₹{platformFee}</span>
              </div>
            </div>

            <hr style={{ margin: "10px 0" }} />

            <div style={row}>
              <b>Total Amount</b>
              <b>₹{total}</b>
            </div>

            <p style={{ color: "green", fontSize: 13, marginTop: 10 }}>
              You saved ₹{discount} on this order
            </p>

            <button
              style={{
                width: "100%",
                marginTop: 15,
                background: "#fb641b",
                color: "#fff",
                padding: 12,
                border: "none",
                borderRadius: 6,
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              PLACE ORDER
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

const row: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  margin: "8px 0",
};

export default Cart;