"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { CartItem, CurrencyCode, Product, Size, StyleThemeId } from "@/types";
import { formatPrice } from "@/data/themes";

interface ToastMessage {
  id: number;
  text: string;
  sub?: string;
}

interface StoreContextValue {
  theme: StyleThemeId;
  setTheme: (theme: StyleThemeId) => void;
  currency: CurrencyCode;
  setCurrency: (currency: CurrencyCode) => void;
  format: (priceINR: number) => string;

  cart: CartItem[];
  cartCount: number;
  cartSubtotalINR: number;
  addToCart: (product: Product, size: Size, colorName?: string, qty?: number) => void;
  removeFromCart: (productId: string, size: Size, color: string) => void;
  updateQty: (productId: string, size: Size, color: string, delta: number) => void;
  clearCart: () => void;

  wishlist: string[];
  toggleWishlist: (product: Product) => void;
  isWishlisted: (productId: string) => boolean;

  isCartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  isWishlistOpen: boolean;
  setWishlistOpen: (open: boolean) => void;
  isSearchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  isStyleOpen: boolean;
  setStyleOpen: (open: boolean) => void;
  isSizeAdvisorOpen: boolean;
  setSizeAdvisorOpen: (open: boolean) => void;
  quickViewProduct: Product | null;
  setQuickViewProduct: (product: Product | null) => void;

  toasts: ToastMessage[];
  pushToast: (text: string, sub?: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<StyleThemeId>("noir");
  const [currency, setCurrency] = useState<CurrencyCode>("INR");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  const [isCartOpen, setCartOpen] = useState(false);
  const [isWishlistOpen, setWishlistOpen] = useState(false);
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [isStyleOpen, setStyleOpen] = useState(false);
  const [isSizeAdvisorOpen, setSizeAdvisorOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Hydrate from localStorage
  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem("tngs-theme") as StyleThemeId | null;
      const savedCurrency = localStorage.getItem("tngs-currency") as CurrencyCode | null;
      const savedCart = localStorage.getItem("tngs-cart");
      const savedWish = localStorage.getItem("tngs-wishlist");
      if (savedTheme && ["noir", "editorial", "cyber", "studio"].includes(savedTheme)) {
        setThemeState(savedTheme);
      }
      if (savedCurrency && ["INR", "USD", "EUR"].includes(savedCurrency)) {
        setCurrency(savedCurrency);
      }
      if (savedCart) setCart(JSON.parse(savedCart));
      if (savedWish) setWishlist(JSON.parse(savedWish));
    } catch {
      // ignore storage errors
    }
    setHydrated(true);
  }, []);

  // Apply data-theme attribute to documentElement
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    if (hydrated) {
      try {
        localStorage.setItem("tngs-theme", theme);
      } catch {
        // ignore
      }
    }
  }, [theme, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem("tngs-currency", currency);
      localStorage.setItem("tngs-cart", JSON.stringify(cart));
      localStorage.setItem("tngs-wishlist", JSON.stringify(wishlist));
    } catch {
      // ignore
    }
  }, [currency, cart, wishlist, hydrated]);

  // Global Cmd/Ctrl + K for search overlay
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setSearchOpen(false);
        setQuickViewProduct(null);
        setStyleOpen(false);
        setSizeAdvisorOpen(false);
        setCartOpen(false);
        setWishlistOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const pushToast = (text: string, sub?: string) => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToasts((prev) => [...prev.slice(-2), { id, text, sub }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  };

  const setTheme = (next: StyleThemeId) => {
    setThemeState(next);
    pushToast(`Style switched to ${next.toUpperCase()}`, "Live visual DNA updated");
  };

  const addToCart = (product: Product, size: Size, colorName?: string, qty = 1) => {
    const selectedColor =
      product.colors.find((c) => c.name === colorName) || product.colors[0];
    setCart((prev) => {
      const idx = prev.findIndex(
        (item) =>
          item.productId === product.id &&
          item.size === size &&
          item.color === selectedColor.name
      );
      if (idx > -1) {
        const updated = [...prev];
        updated[idx] = { ...updated[idx], quantity: updated[idx].quantity + qty };
        return updated;
      }
      return [
        ...prev,
        {
          productId: product.id,
          slug: product.slug,
          name: product.name,
          image: product.images[0],
          color: selectedColor.name,
          colorHex: selectedColor.hex,
          size,
          priceINR: product.priceINR,
          quantity: qty,
          styleWorld: product.styleWorld,
        },
      ];
    });
    pushToast("Added to Bag", `${product.name} · ${size}`);
  };

  const removeFromCart = (productId: string, size: Size, color: string) => {
    setCart((prev) =>
      prev.filter(
        (i) => !(i.productId === productId && i.size === size && i.color === color)
      )
    );
  };

  const updateQty = (productId: string, size: Size, color: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) =>
          i.productId === productId && i.size === size && i.color === color
            ? { ...i, quantity: i.quantity + delta }
            : i
        )
        .filter((i) => i.quantity > 0)
    );
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (product: Product) => {
    setWishlist((prev) => {
      const exists = prev.includes(product.id);
      pushToast(
        exists ? "Removed from Archive" : "Saved to Wishlist",
        product.name
      );
      return exists ? prev.filter((id) => id !== product.id) : [...prev, product.id];
    });
  };

  const isWishlisted = (productId: string) => wishlist.includes(productId);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSubtotalINR = useMemo(
    () => cart.reduce((sum, item) => sum + item.priceINR * item.quantity, 0),
    [cart]
  );

  const format = (priceINR: number) => formatPrice(priceINR, currency);

  return (
    <StoreContext.Provider
      value={{
        theme,
        setTheme,
        currency,
        setCurrency,
        format,
        cart,
        cartCount,
        cartSubtotalINR,
        addToCart,
        removeFromCart,
        updateQty,
        clearCart,
        wishlist,
        toggleWishlist,
        isWishlisted,
        isCartOpen,
        setCartOpen,
        isWishlistOpen,
        setWishlistOpen,
        isSearchOpen,
        setSearchOpen,
        isStyleOpen,
        setStyleOpen,
        isSizeAdvisorOpen,
        setSizeAdvisorOpen,
        quickViewProduct,
        setQuickViewProduct,
        toasts,
        pushToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
