import React from "react";
import { Product } from "../types/Product";

type Props = {
  product: Product;
  onAddToCart: () => void;
  onWishlist: () => void;
};

const ProductCard = ({
  product,
  onAddToCart,
  onWishlist,
}: Props) => {
  return (
    <div
      style={{
        width: "100%",
        padding: "10px",
      }}
    >
       <div
        style={{
          width: "100%",
          height: "160px",
          backgroundColor: "#f5f5f5",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          borderRadius: "8px",
          overflow: "hidden",
        }}
      >
        <img
          src={
            product.image
              ? product.image
              : "https://via.placeholder.com/300"
          }
          alt={product.title}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "contain",
          }}
        />
      </div>

      <h4
        style={{
          fontSize: "14px",
          marginTop: "10px",
        }}
      >
        {product.title}
      </h4>
       <p
        style={{
          fontWeight: "bold",
          marginTop: "4px",
        }}
      >
        ₹{product.price}
      </p>
       
       <div
        style={{
          display: "flex",
          gap: "10px",
          marginTop: "10px",
        }}
      >
       
        <button
          onClick={onAddToCart}
          style={{
            flex: 1,
            padding: "8px",
            backgroundColor: "#ff9f00",
            border: "none",
            borderRadius: "6px",
            color: "#fff",
            cursor: "pointer",
          }}
        >
          🛒 Cart
        </button>

         <button
          onClick={onWishlist}
          style={{
            flex: 1,
            padding: "8px",
            backgroundColor: "#e91e63",
            border: "none",
            borderRadius: "6px",
            color: "#fff",
            cursor: "pointer",
          }}
        >
          ❤️ Wish
        </button>
      </div>
    </div>
  );
};

export default ProductCard;