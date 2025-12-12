import { Home, ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";
import { useCartStore } from "../store/cart-store";

export const Header = () => {
  const { cart } = useCartStore();

  return (
    <div className="relative flex px-4 items-center justify-between h-16 bg-red-500 text-white">
      <Link to="/">
        <Home />
      </Link>

      <div className="flex items-center gap-4">
        <Link to={"/products"}>Tienda</Link>
        <Link to={"/my-cart"} className="cursor-pointer relative flex items-center">
          <ShoppingCart />
          <label className="bg-blue-600 text-xs rounded-full w-4 h-4 absolute -top-2 -right-2 flex items-center justify-center">
            {cart.length}
          </label>
        </Link>
      </div>
    </div>
  );
};
