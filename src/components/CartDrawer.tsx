"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  Plus,
  Minus,
  Trash2,
  ArrowRight,
  ShieldCheck,
  Truck,
  CheckCircle2,
  Tag,
} from "lucide-react";
import { useStore } from "@/context/store-context";

const FREE_SHIPPING_INR = 7500;

export function CartDrawer() {
  const {
    cart,
    cartCount,
    cartSubtotalINR,
    isCartOpen,
    setCartOpen,
    updateQty,
    removeFromCart,
    clearCart,
    format,
    pushToast,
  } = useStore();

  const [promoInput, setPromoInput] = useState("");
  const [discountApplied, setDiscountApplied] = useState(false);
  const [checkedOut, setCheckedOut] = useState(false);

  const progress = Math.min(100, Math.round((cartSubtotalINR / FREE_SHIPPING_INR) * 100));
  const remainingINR = Math.max(0, FREE_SHIPPING_INR - cartSubtotalINR);
  const discountINR = discountApplied ? Math.round(cartSubtotalINR * 0.1) : 0;
  const finalTotalINR = Math.max(0, cartSubtotalINR - discountINR);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoInput.trim().toUpperCase() === "TNGS10") {
      setDiscountApplied(true);
      pushToast("Code TNGS10 Applied", "10% archive discount unlocked");
    } else {
      pushToast("Try code: TNGS10", "10% off your first drop order");
    }
  };

  const handleCheckout = () => {
    setCheckedOut(true);
    setTimeout(() => {
      clearCart();
      setDiscountApplied(false);
      setPromoInput("");
    }, 400);
  };

  const closeDrawer = () => {
    setCartOpen(false);
    setTimeout(() => setCheckedOut(false), 300);
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeDrawer}
            className="fixed inset-0 z-[85] bg-black/60 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 right-0 bottom-0 z-[90] flex w-full max-w-md flex-col border-l border-[var(--border)] bg-[var(--bg)] text-[var(--fg)] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[var(--border)] px-6 py-5">
              <div>
                <h2 className="font-display text-lg font-bold tracking-[0.08em] uppercase">
                  Your Bag ({cartCount})
                </h2>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--fg-muted)]">
                  TNGS Direct Dispatch
                </p>
              </div>
              <button
                onClick={closeDrawer}
                aria-label="Close bag"
                className="flex h-9 w-9 items-center justify-center border border-[var(--border)] hover:border-[var(--border-strong)]"
                style={{ borderRadius: "var(--radius-btn)" }}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Free shipping bar */}
            {!checkedOut && cart.length > 0 && (
              <div className="border-b border-[var(--border)] bg-[var(--bg-elevated)] px-6 py-3">
                <div className="mb-1.5 flex items-center justify-between text-[11px]">
                  <span className="inline-flex items-center gap-1.5 text-[var(--fg-muted)]">
                    <Truck className="h-3.5 w-3.5 text-[var(--accent)]" />
                    {remainingINR === 0
                      ? "Complimentary Express Shipping Unlocked"
                      : `Add ${format(remainingINR)} for Free Express Shipping`}
                  </span>
                  <span className="font-semibold tabular-nums">{progress}%</span>
                </div>
                <div className="h-1 w-full overflow-hidden bg-[var(--border)]">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.4 }}
                    className="h-full bg-[var(--accent)]"
                  />
                </div>
              </div>
            )}

            {/* Content */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {checkedOut ? (
                <div className="flex h-full flex-col items-center justify-center text-center space-y-4">
                  <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20 }}
                    className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-fg)]"
                  >
                    <CheckCircle2 className="h-8 w-8" />
                  </motion.div>
                  <h3 className="font-display text-2xl font-bold">Order Reserved</h3>
                  <p className="max-w-xs text-sm text-[var(--fg-muted)] leading-relaxed">
                    Thank you for exploring the TNGS Clothing interactive demo.
                    Your order confirmation #TNGS-AW26-{Math.floor(1000 + Math.random() * 8999)} has been generated locally.
                  </p>
                  <button
                    onClick={closeDrawer}
                    className="tngs-btn-primary mt-2 px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em]"
                  >
                    Continue Exploring
                  </button>
                </div>
              ) : cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center space-y-4">
                  <p className="font-display text-xl font-semibold">Your bag is empty</p>
                  <p className="max-w-xs text-sm text-[var(--fg-muted)]">
                    Explore Drop 04 Monolith, Techwear Shells, and Quiet Luxury tailoring pieces.
                  </p>
                  <Link
                    href="/collections"
                    onClick={closeDrawer}
                    className="tngs-btn-primary inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em]"
                  >
                    Browse Archive
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ) : (
                <ul className="space-y-5">
                  {cart.map((item) => (
                    <motion.li
                      key={`${item.productId}-${item.size}-${item.color}`}
                      layout
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 40 }}
                      className="flex gap-4 border-b border-[var(--border)] pb-5"
                    >
                      <Link
                        href={`/product/${item.slug}`}
                        onClick={closeDrawer}
                        className="relative h-28 w-22 shrink-0 overflow-hidden bg-[var(--bg-subtle)]"
                        style={{ borderRadius: "var(--radius-card)" }}
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-cover"
                        />
                      </Link>
                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-[10px] uppercase tracking-[0.18em] text-[var(--fg-muted)]">
                              {item.styleWorld}
                            </p>
                            <Link
                              href={`/product/${item.slug}`}
                              onClick={closeDrawer}
                              className="text-sm font-semibold hover:underline"
                            >
                              {item.name}
                            </Link>
                            <p className="mt-1 flex items-center gap-1.5 text-xs text-[var(--fg-muted)]">
                              <span
                                className="h-2.5 w-2.5 rounded-full border border-black/20"
                                style={{ backgroundColor: item.colorHex }}
                              />
                              {item.color} · Size {item.size}
                            </p>
                          </div>
                          <button
                            onClick={() =>
                              removeFromCart(item.productId, item.size, item.color)
                            }
                            aria-label="Remove item"
                            className="p-1 text-[var(--fg-muted)] hover:text-red-500 transition-colors"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div
                            className="inline-flex items-center border border-[var(--border)]"
                            style={{ borderRadius: "var(--radius-btn)" }}
                          >
                            <button
                              onClick={() =>
                                updateQty(item.productId, item.size, item.color, -1)
                              }
                              className="px-2.5 py-1 hover:bg-[var(--bg-subtle)]"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="px-2.5 text-xs font-medium tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() =>
                                updateQty(item.productId, item.size, item.color, 1)
                              }
                              className="px-2.5 py-1 hover:bg-[var(--bg-subtle)]"
                              aria-label="Increase quantity"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <p className="text-sm font-semibold tabular-nums">
                            {format(item.priceINR * item.quantity)}
                          </p>
                        </div>
                      </div>
                    </motion.li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer */}
            {!checkedOut && cart.length > 0 && (
              <div className="border-t border-[var(--border)] bg-[var(--bg-elevated)] px-6 py-5 space-y-4">
                <form onSubmit={handleApplyPromo} className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--fg-muted)]" />
                    <input
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Promo code (try TNGS10)"
                      className="w-full border border-[var(--border)] bg-[var(--bg)] pl-9 pr-3 py-2 text-xs uppercase tracking-[0.1em] outline-none focus:border-[var(--accent)]"
                      style={{ borderRadius: "var(--radius-btn)" }}
                    />
                  </div>
                  <button
                    type="submit"
                    className="tngs-btn-outline px-4 text-[11px] font-semibold uppercase tracking-[0.14em]"
                  >
                    Apply
                  </button>
                </form>

                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between text-[var(--fg-muted)]">
                    <span>Subtotal</span>
                    <span className="tabular-nums">{format(cartSubtotalINR)}</span>
                  </div>
                  {discountApplied && (
                    <div className="flex justify-between text-emerald-500">
                      <span>Code TNGS10 (10%)</span>
                      <span className="tabular-nums">-{format(discountINR)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[var(--fg-muted)]">
                    <span>Shipping</span>
                    <span>{remainingINR === 0 ? "Complimentary" : format(250)}</span>
                  </div>
                  <div className="flex justify-between border-t border-[var(--border)] pt-2.5 text-base font-bold">
                    <span>Total</span>
                    <span className="tabular-nums">
                      {format(finalTotalINR + (remainingINR === 0 ? 0 : 250))}
                    </span>
                  </div>
                </div>

                <button
                  onClick={handleCheckout}
                  className="tngs-btn-primary flex w-full items-center justify-center gap-2 py-3.5 text-xs font-bold uppercase tracking-[0.2em]"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <p className="flex items-center justify-center gap-1.5 text-[10px] text-[var(--fg-muted)]">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  14-day studio exchange · Authenticated numbered garments
                </p>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
