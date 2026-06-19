import api from "./api";
export interface CartItem {
  userId: string;
  productId: string;
  title: string;
  image: string;
  price: number;
  quantity?: number;
}
export const addToCart = (data: CartItem) => {
  return api.post("/cart", data);
};

export const getCart = (userId: string) => {
  return api.get(`/cart/${userId}`);
};

export const removeFromCart = (id: string) => {
  return api.delete(`/cart/${id}`);
};