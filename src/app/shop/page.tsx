"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AIChatWidget } from "@/components/AIChatWidget";
import {
  ShoppingBag,
  Star,
  Filter,
  CheckCircle2,
  X,
  CreditCard,
  ShieldCheck,
  Plus,
  Minus,
  Trash2,
  Sparkles,
} from "lucide-react";

interface CartItem {
  id: number;
  name: string;
  price: number;
  imageUrl: string;
  quantity: number;
}

export default function ShopPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  // Cart state
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<"cart" | "payment" | "success">("cart");
  const [paying, setPaying] = useState(false);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await fetch("/api/shop");
      const data = await res.json();
      if (data.ok && data.data) {
        setProducts(data.data);
      }
    } catch (e) {
      console.error("Error loading products:", e);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = (product: any) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          imageUrl: product.imageUrl,
          quantity: 1,
        },
      ];
    });
    setIsCartOpen(true);
    setCheckoutStep("cart");
  };

  const updateQty = (id: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id: number) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const totalCartValue = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const handleRazorpayMock = () => {
    setPaying(true);
    setTimeout(() => {
      setPaying(false);
      setCheckoutStep("success");
      setCart([]);
    }, 1500);
  };

  const filtered = selectedCategory === "All"
    ? products
    : products.filter((p) => p.category.toLowerCase() === selectedCategory.toLowerCase());

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-stone-900 flex flex-col font-sans">
      <Header />

      <main className="flex-1 py-12 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-stone-200 pb-8">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 rounded-full bg-amber-900/10 px-3.5 py-1 text-xs font-bold text-amber-900">
                <ShoppingBag className="h-3.5 w-3.5 text-amber-700" />
                Shop Ray Furnishings
              </div>
              <h1 className="text-3xl sm:text-5xl font-serif font-bold text-stone-950 tracking-tight">
                Curated Home Decor & Lighting
              </h1>
              <p className="text-sm text-stone-600 max-w-xl">
                Bespoke ribbed borosilicate lighting, sculptural bouclé seating, and natural travertine accents engineered to match our turnkey modular aesthetics.
              </p>
            </div>

            <button
              onClick={() => setIsCartOpen(true)}
              className="relative rounded-2xl bg-stone-900 text-white px-6 py-3.5 text-xs font-bold hover:bg-amber-800 transition-colors flex items-center gap-2.5 shadow-lg shrink-0 self-start md:self-auto"
            >
              <ShoppingBag className="h-4 w-4 text-amber-400" />
              <span>Cart ({cart.reduce((a, b) => a + b.quantity, 0)})</span>
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-amber-500 text-stone-950 text-[11px] font-bold shadow-md">
                  {cart.reduce((a, b) => a + b.quantity, 0)}
                </span>
              )}
            </button>
          </div>

          {/* Category Pills */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
            {["All", "Lighting", "Seating", "Storage", "Accents", "Rugs & Drapes"].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-5 py-2 text-xs font-bold transition-all whitespace-nowrap ${
                  selectedCategory === cat
                    ? "bg-amber-800 text-white shadow-sm"
                    : "bg-white border border-stone-300 text-stone-700 hover:border-amber-700"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Products Grid */}
          {loading ? (
            <div className="text-center py-20 text-stone-500 font-medium text-sm">Loading curated collection...</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((prod) => (
                <div
                  key={prod.id}
                  className="group rounded-3xl bg-white overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 border border-stone-200 flex flex-col justify-between"
                >
                  <div className="relative aspect-[4/3] bg-stone-100 overflow-hidden">
                    <img
                      src={prod.imageUrl}
                      alt={prod.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="rounded-full bg-stone-900/80 px-3 py-1 text-[10px] font-bold text-amber-300 backdrop-blur-md">
                        {prod.category}
                      </span>
                    </div>
                    {prod.originalPrice > prod.price && (
                      <div className="absolute top-3 right-3 rounded-full bg-amber-700 px-2.5 py-1 text-[10px] font-bold text-white">
                        {Math.round(((prod.originalPrice - prod.price) / prod.originalPrice) * 100)}% OFF
                      </div>
                    )}
                  </div>

                  <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-1 text-amber-500 text-xs font-bold">
                        <Star className="h-3.5 w-3.5 fill-amber-500" />
                        <span>{prod.rating || 4.9}</span>
                        <span className="text-stone-400 font-normal ml-1">Verified Craft</span>
                      </div>
                      <h3 className="text-lg font-serif font-bold text-stone-900 leading-snug group-hover:text-amber-900 transition-colors">
                        {prod.name}
                      </h3>
                      <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed">
                        {prod.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
                      <div>
                        <div className="text-lg font-serif font-bold text-stone-950">
                          ₹{prod.price.toLocaleString()}
                        </div>
                        {prod.originalPrice > prod.price && (
                          <div className="text-[11px] text-stone-400 line-through">
                            ₹{prod.originalPrice.toLocaleString()}
                          </div>
                        )}
                      </div>

                      <button
                        onClick={() => addToCart(prod)}
                        className="rounded-2xl bg-stone-900 text-white px-4 py-2.5 text-xs font-bold hover:bg-amber-800 transition-all flex items-center gap-1.5 shadow-md"
                      >
                        <Plus className="h-3.5 w-3.5 text-amber-400" /> Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Cart Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="w-full max-w-md bg-white h-full shadow-2xl border-l border-stone-200 flex flex-col animate-in slide-in-from-right duration-300">
            {/* Header */}
            <div className="p-6 bg-stone-900 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-amber-400" />
                <h3 className="text-base font-serif font-bold">Furnishings Bag</h3>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="rounded-full p-1.5 text-stone-300 hover:bg-white/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6">
              {checkoutStep === "cart" && (
                <>
                  {cart.length === 0 ? (
                    <div className="text-center py-16 space-y-3">
                      <ShoppingBag className="h-12 w-12 text-stone-300 mx-auto" />
                      <h4 className="text-base font-bold text-stone-700">Your bag is empty</h4>
                      <p className="text-xs text-stone-500">Explore our lighting and bouclé seating to elevate your home.</p>
                      <button
                        onClick={() => setIsCartOpen(false)}
                        className="mt-4 rounded-xl bg-amber-800 text-white px-5 py-2.5 text-xs font-bold"
                      >
                        Continue Shopping
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {cart.map((item) => (
                        <div key={item.id} className="flex items-center gap-4 pb-4 border-b border-stone-100">
                          <img src={item.imageUrl} alt={item.name} className="h-16 w-16 rounded-xl object-cover bg-stone-100 shrink-0" />
                          <div className="flex-1 min-w-0">
                            <h4 className="text-xs font-bold text-stone-900 truncate">{item.name}</h4>
                            <div className="text-xs font-bold text-amber-900 mt-0.5">₹{item.price.toLocaleString()}</div>
                            <div className="flex items-center gap-3 mt-2">
                              <button
                                onClick={() => updateQty(item.id, -1)}
                                className="h-6 w-6 rounded-lg bg-stone-100 text-stone-700 font-bold flex items-center justify-center hover:bg-stone-200"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="text-xs font-bold">{item.quantity}</span>
                              <button
                                onClick={() => updateQty(item.id, 1)}
                                className="h-6 w-6 rounded-lg bg-stone-100 text-stone-700 font-bold flex items-center justify-center hover:bg-stone-200"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                              <button
                                onClick={() => removeItem(item.id)}
                                className="ml-auto text-stone-400 hover:text-red-600 p-1"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}

              {checkoutStep === "payment" && (
                <div className="space-y-6">
                  <div className="rounded-2xl bg-amber-50 p-4 border border-amber-200 text-xs space-y-1">
                    <div className="font-bold text-amber-900 flex items-center gap-1.5">
                      <CreditCard className="h-4 w-4" /> Razorpay Test Mode Active
                    </div>
                    <div className="text-stone-600">Simulate secure instant checkout without entering real bank details.</div>
                  </div>

                  <div className="space-y-3 text-xs">
                    <div className="flex justify-between text-stone-600">
                      <span>Items Subtotal:</span>
                      <span className="font-bold text-stone-900">₹{totalCartValue.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-emerald-700 font-semibold">
                      <span>Shipping (Turnkey Hub Priority):</span>
                      <span>FREE</span>
                    </div>
                    <div className="pt-2 border-t border-stone-200 flex justify-between text-sm font-bold text-stone-950">
                      <span>Total Due:</span>
                      <span className="text-amber-900">₹{totalCartValue.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              )}

              {checkoutStep === "success" && (
                <div className="text-center py-12 space-y-4">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600">
                    <CheckCircle2 className="h-10 w-10" />
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-stone-900">Payment Confirmed!</h3>
                  <p className="text-xs text-stone-600 max-w-xs mx-auto">
                    Your furnishings order has been dispatched from our Jubilee Hills regional warehouse. A tracking number will be sent via WhatsApp.
                  </p>
                  <button
                    onClick={() => {
                      setIsCartOpen(false);
                      setCheckoutStep("cart");
                    }}
                    className="mt-6 rounded-xl bg-stone-900 text-white px-6 py-3 text-xs font-bold"
                  >
                    Close & Return to Studio
                  </button>
                </div>
              )}
            </div>

            {/* Footer Actions */}
            {checkoutStep !== "success" && cart.length > 0 && (
              <div className="p-6 bg-stone-50 border-t border-stone-200 space-y-3">
                <div className="flex justify-between items-center text-sm font-bold text-stone-900">
                  <span>Total Investment:</span>
                  <span className="text-xl font-serif text-amber-900">₹{totalCartValue.toLocaleString()}</span>
                </div>

                {checkoutStep === "cart" ? (
                  <button
                    onClick={() => setCheckoutStep("payment")}
                    className="w-full rounded-2xl bg-stone-900 text-white py-3.5 text-xs font-bold hover:bg-amber-800 transition-colors shadow-lg"
                  >
                    Proceed to Razorpay Checkout →
                  </button>
                ) : (
                  <button
                    onClick={handleRazorpayMock}
                    disabled={paying}
                    className="w-full rounded-2xl bg-gradient-to-r from-amber-800 to-amber-900 text-white py-3.5 text-xs font-bold hover:from-amber-900 hover:to-amber-950 transition-all shadow-lg flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {paying ? "Processing Payment via Razorpay..." : `Pay ₹${totalCartValue.toLocaleString()} Now (Test Mode)`}
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      <Footer />
      <AIChatWidget />
    </div>
  );
}
