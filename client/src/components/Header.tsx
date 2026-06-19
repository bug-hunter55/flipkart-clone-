import { useNavigate } from "react-router-dom";
interface HeaderProps {
  cartCount: number;
  wishlistCount: number;
  searchText?: string;
  setSearchText?: (value: string) => void;
}
const Header = ({
  cartCount,
  wishlistCount,
  searchText,
  setSearchText,
}: HeaderProps) => {
  const navigate = useNavigate();

  const user = localStorage.getItem("user")
    ? JSON.parse(localStorage.getItem("user") as string)
    : null;

  const goToHome = () => navigate("/home");
  const goToCart = () => navigate("/cart");
  const goToWishlist = () => navigate("/wishlist");
  const goToLogin = () => navigate("/");

  const logoutUser = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");

    alert("Logged out successfully");
    navigate("/");
  };

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "20px",
        padding: "12px 30px",
        backgroundColor: "#2874f0",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
    
      <h2
        onClick={goToHome}
        style={{
          color: "#fff",
          cursor: "pointer",
          margin: 0,
        }}
      >
        Flipkart 
      </h2>

   
      {setSearchText && (
        <input
          type="text"
          placeholder="Search products..."
          value={searchText || ""}
          onChange={(e) => setSearchText(e.target.value)}
          style={{
            flex: 1,
            padding: "10px",
            borderRadius: "5px",
            border: "none",
            outline: "none",
          }}
        />
      )}

     
      <div
        onClick={goToWishlist}
        style={{
          color: "#fff",
          cursor: "pointer",
        }}
      >
        ❤️ Wishlist ({wishlistCount})
      </div>

     
      <div
        onClick={goToCart}
        style={{
          color: "#fff",
          cursor: "pointer",
        }}
      >
        🛒 Cart ({cartCount})
      </div>

   
      {user ? (
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span style={{ color: "#fff" }}>
            👤 {user.name}
          </span>

          <button
            onClick={logoutUser}
            style={{
              padding: "6px 12px",
              border: "none",
              cursor: "pointer",
              background: "red",
              color: "#fff",
              borderRadius: "4px",
            }}
          >
            Logout
          </button>
        </div>
      ) : (
        <button
          onClick={goToLogin}
          style={{
            padding: "8px 14px",
            border: "none",
            cursor: "pointer",
            background: "#fff",
            color: "#2874f0",
            fontWeight: "bold",
            borderRadius: "4px",
          }}
        >
          Login
        </button>
      )}
    </div>
  );
};

export default Header;