import api from "./api";

export interface WishlistProduct {
  _id?: string;
  productId?: string;
  title: string;
  image: string;
  price: number;
}

const getUserId = (): string => {
  const user = JSON.parse(
    localStorage.getItem("user") || "{}"
  );

  return user?.id || "";
};

export const getWishlist = async (): Promise<WishlistProduct[]> => {
  const userId = getUserId();

  if (!userId) return [];

  const res = await api.get(`/wishlist/${userId}`);

  return res.data?.wishlist ?? [];
};

export const toggleWishlist = async (
  product: WishlistProduct
): Promise<void> => {
  const userId = getUserId();

  if (!userId) {
    throw new Error("User not logged in");
  }

  await api.post("/wishlist", {
    userId,
    productId: product.productId || product._id,
    title: product.title,
    image: product.image,
    price: product.price,
  });
};

export const removeWishlistItem = async (
  id: string
): Promise<void> => {
  await api.delete(`/wishlist/${id}`);
};