
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const savedCart = localStorage.getItem("store-cart");
      return savedCart ? JSON.parse(savedCart) : [];
    } catch {
      return [];
    }
  });

  // Save cart in LocalStorage
  useEffect(() => {
    localStorage.setItem("store-cart", JSON.stringify(cartItems));
  }, [cartItems]);

//   // Add product to cart
//   const addToCart = (product) => {
//     setCartItems((prevItems) => {
//       const existingProduct = prevItems.find(
//         (item) => item.id === product.id
//       );

//       if (existingProduct) {
//         return prevItems.map((item) =>
//           item.id === product.id
//             ? { ...item, quantity: item.quantity + 1 }
//             : item
//         );
//       }

//       return [...prevItems, { ...product, quantity: 1 }];
//     });
//   };


const addToCart = (product) => {
  console.log("CONTEXT RECEIVED:", product);

  setCartItems((prevItems) => {
    const existingProduct = prevItems.find(
      (item) => item.id === product.id
    );

    if (existingProduct) {
      return prevItems.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    }

    return [...prevItems, { ...product, quantity: 1 }];
  });
};


  // Remove product
  const removeFromCart = (productId) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => item.id !== productId)
    );
  };

  // Update quantity
  const updateQuantity = (productId, action) => {
    setCartItems((prevItems) =>
      prevItems
        .map((item) => {
          if (item.id !== productId) return item;

          const newQuantity =
            action === "increase"
              ? item.quantity + 1
              : item.quantity - 1;

          return { ...item, quantity: newQuantity };
        })
        .filter((item) => item.quantity > 0)
    );
  };

  // Clear entire cart
  const clearCart = () => {
    setCartItems([]);
  };

  // Total quantity
  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Total price
  const cartTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  useEffect(() => {
  console.log("UPDATED CART ITEMS:", cartItems);
  console.log("UPDATED CART COUNT:", cartCount);
}, [cartItems, cartCount]);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        cartTotal,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

// Custom hook
export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
}
