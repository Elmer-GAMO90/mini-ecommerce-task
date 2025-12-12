import { useCartStore } from "@/common/store/cart-store";
import { Link } from "react-router-dom";

const MyCartScreen = () => {
  const { cart, removeProductFromCart, increaseProductQuantity, decreaseProductQuantity, getCartTotal } = useCartStore();

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Carrito de compras</h1>
      {
        cart.length === 0 ? (
          <div className="text-center">
            <p className="text-lg mb-4">Tu carrito de compras esta vacío</p>
            <Link to="/products" className="text-blue-500 hover:underline">
              Continuar comprando
            </Link>
          </div>
        ) : (
          <div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {cart.map((item) => (
                <div key={item.id} className="border rounded-lg p-4 flex flex-col">
                  <img src={item.image} alt={item.title} className="w-32 h-32 object-contain mx-auto mb-4" />
                  <h2 className="text-xl font-semibold mb-2">{item.title}</h2>
                  <p className="text-gray-700 mb-2">Price: ${item.price.toFixed(2)}</p>
                  <div className="flex items-center mb-4">
                    <button
                      onClick={() => decreaseProductQuantity(item.id)}
                      className="bg-gray-200 text-gray-800 px-3 py-1 rounded-l-md hover:bg-gray-300"
                    >
                      -
                    </button>
                    <span className="px-4 py-1 border-t border-b">{item.quantity}</span>
                    <button
                      onClick={() => increaseProductQuantity(item.id)}
                      className="bg-gray-200 text-gray-800 px-3 py-1 rounded-r-md hover:bg-gray-300"
                    >
                      +
                    </button>
                  </div>
                  <p className="text-lg font-medium mb-4">Subtotal: ${(item.price * item.quantity).toFixed(2)}</p>
                  <button
                    onClick={() => removeProductFromCart(item.id)}
                    className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 self-start"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
            <div className="mt-8 p-4 border-t-2 border-gray-200 flex justify-between items-center">
              <h2 className="text-2xl font-bold">Total:</h2>
              <span className="text-2xl font-bold">${getCartTotal().toFixed(2)}</span>
            </div>
            <div className="mt-6 flex justify-end">
              <Link
                to="/checkout"
                className="bg-green-500 text-white px-6 py-3 rounded-md hover:bg-green-600 text-lg"
              >
                Proceed to Checkout
              </Link>
            </div>
          </div>
        )
      }
    </div>
  );
};

export default MyCartScreen;
