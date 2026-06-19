import api from "./api";

export const getProducts = async () => {
  try {
    const res = await api.get("/products");

    console.log("API RESPONSE:", res.data);

    return res.data?.products || [];
  } catch (err) {
    console.error("Product fetch error:", err);
    return [];
  }
};