import React from "react";
const Banner = () => {
  const bannerImage =
    "https://images.pexels.com/photos/5650023/pexels-photo-5650023.jpeg";

  return (
    <div
      style={{
        width: "100%",
        padding: "16px 20px",
        background: "#f1f3f6",
      }}
    >
      <div
        style={{
          width: "100%",
          height: "240px",
          borderRadius: "12px",
          overflow: "hidden",
          boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
        }}
      >
        <img
          src={bannerImage}
          alt="banner"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </div>
    </div>
  );
};

export default Banner;