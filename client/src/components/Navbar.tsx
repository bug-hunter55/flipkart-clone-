import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../redux/store";
import { setSearchTerm } from "../redux/slices/searchSlice";

const Navbar = () => {
  const dispatch = useDispatch();

  const user = useSelector(
    (state: RootState) => state.auth.user
  );

  const cartCount = useSelector(
    (state: RootState) =>
      state.cart.cartItems.length
  );

  const wishlistCount = useSelector(
    (state: RootState) =>
      state.wishlist.items.length
  );

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "12px 20px",
        backgroundColor: "#2874f0",
        color: "#fff",
      }}
    >
   
      <Link
        to="/"
        style={{
          fontSize: "22px",
          fontWeight: "bold",
          color: "#fff",
          textDecoration: "none",
        }}
      >
        Flipkart
      </Link>


      <input
        type="text"
        placeholder="Search products..."
        onChange={(e) =>
          dispatch(setSearchTerm(e.target.value))
        }
        style={{
          width: "400px",
          padding: "8px",
          borderRadius: "5px",
          border: "none",
          outline: "none",
        }}
      />

     
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "20px",
        }}
      >
   
        <Link
          to="/wishlist"
          style={{
            color: "#fff",
            textDecoration: "none",
          }}
        >
          ❤️ Wishlist ({wishlistCount})
        </Link>
        <Link
          to="/cart"
          style={{
            color: "#fff",
            textDecoration: "none",
          }}
        >
          🛒 Cart ({cartCount})
        </Link>
        {user ? (
          <Link
            to="/profile"
            style={{
              color: "#fff",
              textDecoration: "none",
              fontWeight: "bold",
            }}
          >
            👤 {user.name}
          </Link>
        ) : (
          <Link
            to="/login"
            style={{
              color: "#fff",
              textDecoration: "none",
            }}
          >
            Login
          </Link>
        )}
      </div>
    </div>
  );
};

export default Navbar;