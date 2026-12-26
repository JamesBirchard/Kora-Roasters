import {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useMemo,
} from 'react';

const STORAGE_KEY = 'kora_cart_v1';

const CartContext = createContext(null);

function buildCartKey(productId, grind, weight) {
  return `${productId}|${grind}|${weight}`;
}

function loadInitialItems() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const { product, grind, weight, quantity = 1 } = action.payload;
      const cartKey = buildCartKey(product.id, grind, weight);
      const unitPrice = product.prices[weight];

      const existingIndex = state.items.findIndex(
        (item) => item.cartKey === cartKey
      );

      if (existingIndex !== -1) {
        const updatedItems = state.items.map((item, idx) =>
          idx === existingIndex
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
        return { ...state, items: updatedItems };
      }

      const newItem = {
        cartKey,
        productId: product.id,
        name: product.name,
        image: product.image,
        grind,
        weight,
        unitPrice,
        quantity,
      };

      return { ...state, items: [...state.items, newItem] };
    }

    case 'UPDATE_QTY': {
      const { cartKey, delta } = action.payload;
      const updatedItems = state.items
        .map((item) =>
          item.cartKey === cartKey
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0);

      return { ...state, items: updatedItems };
    }

    case 'REMOVE_ITEM': {
      const { cartKey } = action.payload;
      return {
        ...state,
        items: state.items.filter((item) => item.cartKey !== cartKey),
      };
    }

    case 'CLEAR_CART': {
      return { ...state, items: [] };
    }

    case 'OPEN_CART': {
      return { ...state, isOpen: true };
    }

    case 'CLOSE_CART': {
      return { ...state, isOpen: false };
    }

    case 'TOGGLE_CART': {
      return { ...state, isOpen: !state.isOpen };
    }

    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, undefined, () => ({
    items: loadInitialItems(),
    isOpen: false,
  }));

  // Persist cart items to localStorage whenever they change
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
    } catch {
      // Ignore storage quota or private-browsing errors
    }
  }, [state.items]);

  // Lock background page scroll while the cart drawer is open
  useEffect(() => {
    if (state.isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [state.isOpen]);

  const totals = useMemo(() => {
    const totalItems = state.items.reduce(
      (sum, item) => sum + item.quantity,
      0
    );
    const subtotal = state.items.reduce(
      (sum, item) => sum + item.unitPrice * item.quantity,
      0
    );
    return { totalItems, subtotal };
  }, [state.items]);

  const value = useMemo(
    () => ({
      items: state.items,
      isOpen: state.isOpen,
      totalItems: totals.totalItems,
      subtotal: totals.subtotal,
      addItem: (product, grind, weight, quantity = 1) =>
        dispatch({
          type: 'ADD_ITEM',
          payload: { product, grind, weight, quantity },
        }),
      updateQty: (cartKey, delta) =>
        dispatch({ type: 'UPDATE_QTY', payload: { cartKey, delta } }),
      removeItem: (cartKey) =>
        dispatch({ type: 'REMOVE_ITEM', payload: { cartKey } }),
      clearCart: () => dispatch({ type: 'CLEAR_CART' }),
      openCart: () => dispatch({ type: 'OPEN_CART' }),
      closeCart: () => dispatch({ type: 'CLOSE_CART' }),
      toggleCart: () => dispatch({ type: 'TOGGLE_CART' }),
    }),
    [state.items, state.isOpen, totals]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}