import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { CartItem, Product } from "../types";

interface CartStore {
  cart: CartItem[];
  addProductToCart: (newProduct: Product) => void;
  removeProductFromCart: (productId: number) => void;
  increaseProductQuantity: (productId: number) => void;
  decreaseProductQuantity: (productId: number) => void;
  getCartTotal: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      cart: [],

      addProductToCart: (newProduct) => {
        const { cart } = get();
        const productIndex = cart.findIndex((item) => item.id === newProduct.id);

        if (productIndex !== -1) {
          set((state) => {
            const updatedCart = [...state.cart];
            updatedCart[productIndex].quantity += 1;
            return { cart: updatedCart };
          });
        } else {
          set((state) => ({ cart: [...state.cart, { ...newProduct, quantity: 1 }] }));
        }
      },

      removeProductFromCart: (productId) => {
        set((state) => ({
          cart: state.cart.filter((item) => item.id !== productId),
        }));
      },

      increaseProductQuantity: (productId) => {
        set((state) => ({
          cart: state.cart.map((item) =>
            item.id === productId ? { ...item, quantity: item.quantity + 1 } : item
          ),
        }));
      },

      decreaseProductQuantity: (productId) => {
        set((state) => ({
          cart: state.cart
            .map((item) =>
              item.id === productId ? { ...item, quantity: item.quantity - 1 } : item
            )
            .filter((item) => item.quantity > 0),
        }));
      },

      getCartTotal: () => {
        const { cart } = get();
        return cart.reduce((total, item) => total + item.price * item.quantity, 0);
      },
    }),
    {
      name: "cart-storage",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
