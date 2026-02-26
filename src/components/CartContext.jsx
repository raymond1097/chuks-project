import { createContext, useState, useContext, useEffect } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  // Load cart from localStorage, or start empty
  const [items, setItems] = useState(() => {
    const savedCart = localStorage.getItem("chuks_kitchen_cart");
    if (savedCart) {
      return JSON.parse(savedCart);
    } else {
      return [];
    }
  });

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("chuks_kitchen_cart", JSON.stringify(items));
  }, [items]);

  function addToCart(product, customization = {}) {
    const productId = String(product.id);
    const uniqueId = `${product.id}-${JSON.stringify(customization)}`;

    setItems((prevItems) => {
      // Check if product with same customization already exists
      const existingItem = prevItems.find((item) => item.uniqueId === uniqueId);

      if (existingItem) {
        // Increase quantity for this item
        return prevItems.map((item) => {
          if (item.uniqueId === uniqueId) {
            return { ...item, quantity: item.quantity + 1 };
          } else {
            return item;
          }
        });
      }

      return [
        ...prevItems,
        {
          ...product,
          id: productId,
          quantity: 1,
          uniqueId: uniqueId,
          customization: customization,
        },
      ];
    });
  }

  function increaseQty(uniqueId) {
    setItems((prevItems) => {
      return prevItems.map((item) => {
        if (item.uniqueId === uniqueId) {
          return { ...item, quantity: item.quantity + 1 };
        } else {
          return item;
        }
      });
    });
  }

  function decreaseQty(uniqueId) {
    setItems((prevItems) => {
      return prevItems.map((item) => {
        if (item.uniqueId === uniqueId && item.quantity > 1) {
          return { ...item, quantity: item.quantity - 1 };
        } else {
          return item;
        }
      });
    });
  }

  function removeItem(uniqueId) {
    setItems((prevItems) => {
      return prevItems.filter((item) => item.uniqueId !== uniqueId);
    });
  }

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        increaseQty,
        decreaseQty,
        removeItem,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  return useContext(CartContext);
}
