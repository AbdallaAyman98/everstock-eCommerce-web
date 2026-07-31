import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

import {
  addCartItemApi,
  clearCartApi,
  getCartApi,
  removeCartItemApi,
  updateCartItemApi,
  type CartItem,
} from '../api/cartApi';

import { useAuth } from '../context/AuthContext';

const GUEST_CART_KEY = 'guestCart';
const ACCESS_TOKEN_KEY = 'accessToken';

type GuestCartItem = CartItem;
type CartProduct = CartItem['product'];

type CartContextValue = {
  cartItems: CartItem[];
  totalCartItems: number;
  isCartLoading: boolean;
  loadingProductId: number | null;
  getCartItem: (productId: number) => CartItem | undefined;
  loadCart: () => Promise<void>;
  addItem: (product: CartProduct, quantity?: number) => Promise<void>;
  removeItem: (productId: number) => Promise<void>;
  updateQuantity: (productId: number, quantity: number) => Promise<void>;
  clearCart: () => Promise<void>;
};

const CartContext = createContext<CartContextValue | null>(null);

function hasAccessToken(): boolean {
  return Boolean(localStorage.getItem(ACCESS_TOKEN_KEY));
}

export function CartProvider({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAuth();

  const hasAuthSession = isAuthenticated && hasAccessToken();

  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartLoading, setIsCartLoading] = useState(false);
  const [loadingProductId, setLoadingProductId] = useState<number | null>(null);

  const loadCart = async () => {
    if (!hasAuthSession) {
      setCartItems(getGuestCartItems());
      return;
    }

    try {
      setIsCartLoading(true);

      const cart = await getCartApi();
      setCartItems(cart.items);
    } catch {
      setCartItems([]);
    } finally {
      setIsCartLoading(false);
    }
  };

  const copyGuestCartToBackend = async () => {
    const guestCartItems = getGuestCartItems();

    if (guestCartItems.length === 0) {
      localStorage.removeItem(GUEST_CART_KEY);
      return;
    }

    for (const item of guestCartItems) {
      await addCartItemApi({
        productId: item.product.id,
        quantity: item.quantity,
      });
    }

    localStorage.removeItem(GUEST_CART_KEY);
  };

  useEffect(() => {
    let isMounted = true;

    const syncCart = async () => {
      if (!hasAuthSession) {
        if (isMounted) {
          setCartItems(getGuestCartItems());
        }

        return;
      }

      try {
        setIsCartLoading(true);

        const backendCart = await getCartApi();

        if (backendCart.items.length === 0) {
          await copyGuestCartToBackend();
        }

        const latestCart = await getCartApi();

        if (isMounted) {
          setCartItems(latestCart.items);
        }
      } catch {
        if (isMounted) {
          setCartItems([]);
        }
      } finally {
        if (isMounted) {
          setIsCartLoading(false);
        }
      }
    };

    syncCart();

    return () => {
      isMounted = false;
    };
  }, [hasAuthSession]);

  const getCartItem = (productId: number) => {
    return cartItems.find((item) => item.product.id === productId);
  };

  const addItem = async (product: CartProduct, quantity = 1) => {
    setLoadingProductId(product.id);

    try {
      if (!hasAuthSession) {
        const updatedCart = addGuestCartItem(product, quantity);
        setCartItems(updatedCart);
        return;
      }

      await addCartItemApi({
        productId: product.id,
        quantity,
      });

      await loadCart();
    } finally {
      setLoadingProductId(null);
    }
  };

  const removeItem = async (productId: number) => {
    setLoadingProductId(productId);

    try {
      if (!hasAuthSession) {
        const updatedCart = removeGuestCartItem(productId);
        setCartItems(updatedCart);
        return;
      }

      await removeCartItemApi(productId);
      await loadCart();
    } finally {
      setLoadingProductId(null);
    }
  };

  const updateQuantity = async (productId: number, quantity: number) => {
    if (quantity <= 0) {
      await removeItem(productId);
      return;
    }

    setLoadingProductId(productId);

    try {
      if (!hasAuthSession) {
        const updatedCart = updateGuestCartItem(productId, quantity);
        setCartItems(updatedCart);
        return;
      }

      await updateCartItemApi(productId, {
        quantity,
      });

      await loadCart();
    } finally {
      setLoadingProductId(null);
    }
  };

  const clearCart = async () => {
    if (!hasAuthSession) {
      localStorage.removeItem(GUEST_CART_KEY);
      setCartItems([]);
      return;
    }

    await clearCartApi();
    setCartItems([]);
  };

  const totalCartItems = useMemo(() => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  }, [cartItems]);

  const value = useMemo<CartContextValue>(
    () => ({
      cartItems,
      totalCartItems,
      isCartLoading,
      loadingProductId,
      getCartItem,
      loadCart,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
    }),
    [cartItems, totalCartItems, isCartLoading, loadingProductId, hasAuthSession]
  );

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

function getGuestCartItems(): GuestCartItem[] {
  const storedGuestCart = localStorage.getItem(GUEST_CART_KEY);

  if (!storedGuestCart) {
    return [];
  }

  try {
    return JSON.parse(storedGuestCart);
  } catch {
    localStorage.removeItem(GUEST_CART_KEY);
    return [];
  }
}

function saveGuestCartItems(items: GuestCartItem[]) {
  localStorage.setItem(GUEST_CART_KEY, JSON.stringify(items));
}

function addGuestCartItem(
  product: CartProduct,
  quantity: number
): GuestCartItem[] {
  const guestCartItems = getGuestCartItems();

  const existingItem = guestCartItems.find(
    (item) => item.product.id === product.id
  );

  if (existingItem) {
    existingItem.quantity += quantity;
    existingItem.subTotal = existingItem.product.price * existingItem.quantity;
  } else {
    guestCartItems.push({
      product,
      quantity,
      subTotal: product.price * quantity,
    });
  }

  saveGuestCartItems(guestCartItems);

  return guestCartItems;
}

function removeGuestCartItem(productId: number): GuestCartItem[] {
  const guestCartItems = getGuestCartItems().filter(
    (item) => item.product.id !== productId
  );

  saveGuestCartItems(guestCartItems);

  return guestCartItems;
}

function updateGuestCartItem(
  productId: number,
  quantity: number
): GuestCartItem[] {
  const guestCartItems = getGuestCartItems().map((item) => {
    if (item.product.id !== productId) {
      return item;
    }

    return {
      ...item,
      quantity,
      subTotal: item.product.price * quantity,
    };
  });

  saveGuestCartItems(guestCartItems);

  return guestCartItems;
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error('useCart must be used inside CartProvider');
  }

  return context;
}