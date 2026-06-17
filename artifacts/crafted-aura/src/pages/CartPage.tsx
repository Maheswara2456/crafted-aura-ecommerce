import { Link, useLocation } from "wouter";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { useGetCart, useUpdateCartItem, useRemoveCartItem, useCreateOrder, getGetCartQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { isLoggedIn } from "@/lib/auth";
import { formatPrice } from "@/lib/utils";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function CartPage() {
  const [, navigate] = useLocation();
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [address, setAddress] = useState("");

  const { data: cart, isLoading } = useGetCart({ query: { enabled: isLoggedIn() } });
  const updateItem = useUpdateCartItem();
  const removeItem = useRemoveCartItem();
  const createOrder = useCreateOrder();

  if (!isLoggedIn()) {
    return (
      <div className="min-h-screen bg-[#DDE6D0] flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag size={48} className="mx-auto mb-4 text-primary opacity-50" />
          <h2 className="font-serif text-2xl text-[#2C2416] mb-2">Please log in</h2>
          <p className="font-sans text-sm text-[#6B5A3E] mb-6">You need to be logged in to view your cart</p>
          <Link href="/login" className="bg-primary text-white font-sans font-medium px-6 py-3 rounded-xl hover:bg-primary/90 transition-colors">Login</Link>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return <div className="min-h-screen bg-[#DDE6D0] flex items-center justify-center"><div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" /></div>;
  }

  const items = cart?.items ?? [];
  const subtotal = cart?.subtotal ?? 0;
  const shipping = cart?.shipping ?? 0;
  const total = cart?.total ?? 0;

  function handleQty(id: number, qty: number) {
    if (qty < 1) return;
    updateItem.mutate({ params: { id }, data: { quantity: qty } }, {
      onSuccess: () => queryClient.invalidateQueries({ queryKey: getGetCartQueryKey() }),
    });
  }

  function handleRemove(id: number) {
    removeItem.mutate({ params: { id } }, {
      onSuccess: () => queryClient.invalidateQueries({ queryKey: getGetCartQueryKey() }),
    });
  }

  function handlePlaceOrder(e: React.FormEvent) {
    e.preventDefault();
    if (!address.trim()) return;
    createOrder.mutate({ data: { shippingAddress: address } }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetCartQueryKey() });
        toast({ title: "Order placed!", description: "Your order has been placed successfully." });
        navigate("/orders");
      },
    });
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#DDE6D0] flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag size={64} className="mx-auto mb-4 text-primary opacity-30" />
          <h2 className="font-serif text-3xl text-[#2C2416] mb-2">Your cart is empty</h2>
          <p className="font-sans text-sm text-[#6B5A3E] mb-8">Explore our collection and add something beautiful to your home</p>
          <Link href="/furniture" className="inline-flex items-center gap-2 bg-primary text-white font-sans font-medium px-6 py-3 rounded-xl hover:bg-primary/90 transition-colors">
            Browse Collection <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#DDE6D0]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8">
          <h1 className="font-serif text-4xl font-bold text-[#2C2416]">Your Cart</h1>
          <p className="font-sans text-sm text-[#6B5A3E] mt-1">Review your items and proceed to checkout</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Items */}
          <div className="lg:col-span-2 space-y-4">
            {/* Header */}
            <div className="hidden sm:grid grid-cols-12 gap-4 px-4 py-2 text-xs font-sans font-medium text-[#6B5A3E] uppercase tracking-wider">
              <div className="col-span-6">Product</div>
              <div className="col-span-2 text-center">Price</div>
              <div className="col-span-2 text-center">Quantity</div>
              <div className="col-span-2 text-right">Total</div>
            </div>

            {items.map(item => (
              <div key={item.id} className="bg-[#F5F0E8] rounded-2xl p-4 shadow-sm flex gap-4">
                <Link href={`/products/${item.productId}`}>
                  <img
                    src={item.product?.images?.[0] || "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=200&q=80"}
                    alt={item.product?.name}
                    className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-xl flex-shrink-0 hover:opacity-90 transition-opacity"
                  />
                </Link>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <Link href={`/products/${item.productId}`} className="font-serif text-base font-semibold text-[#2C2416] hover:text-primary transition-colors line-clamp-2">{item.product?.name}</Link>
                    <button onClick={() => handleRemove(item.id)} className="flex-shrink-0 p-1.5 text-[#6B5A3E] hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                      <Trash2 size={15} />
                    </button>
                  </div>
                  <p className="font-sans text-xs text-[#6B5A3E] capitalize mb-3">{item.product?.category}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 bg-[#DDE6D0] rounded-xl p-1">
                      <button onClick={() => handleQty(item.id, item.quantity - 1)} disabled={item.quantity <= 1} className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-[#F5F0E8] transition-colors disabled:opacity-40">
                        <Minus size={12} />
                      </button>
                      <span className="font-sans text-sm font-semibold text-[#2C2416] w-6 text-center">{item.quantity}</span>
                      <button onClick={() => handleQty(item.id, item.quantity + 1)} className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-[#F5F0E8] transition-colors">
                        <Plus size={12} />
                      </button>
                    </div>
                    <div className="text-right">
                      <p className="font-sans text-sm font-bold text-[#2C2416]">{formatPrice((item.product?.price ?? 0) * item.quantity)}</p>
                      <p className="font-sans text-xs text-[#6B5A3E]">{formatPrice(item.product?.price ?? 0)} each</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <Link href="/furniture" className="inline-flex items-center gap-2 font-sans text-sm text-[#6B5A3E] hover:text-primary transition-colors mt-2">
              <ArrowRight size={14} className="rotate-180" /> Continue Shopping
            </Link>
          </div>

          {/* Summary */}
          <div>
            <div className="bg-[#F5F0E8] rounded-2xl p-6 shadow-sm sticky top-24">
              <h3 className="font-serif text-xl font-bold text-[#2C2416] mb-5">Order Summary</h3>
              <div className="space-y-3 mb-5">
                <div className="flex justify-between">
                  <span className="font-sans text-sm text-[#6B5A3E]">Subtotal</span>
                  <span className="font-sans text-sm font-medium text-[#2C2416]">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-sans text-sm text-[#6B5A3E]">Shipping</span>
                  <span className="font-sans text-sm font-medium text-[#2C2416]">{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
                </div>
                {shipping === 0 && <p className="font-sans text-xs text-green-600">Free delivery on orders above ₹5,000</p>}
                <div className="border-t border-[#DDE6D0] pt-3 flex justify-between">
                  <span className="font-sans text-base font-semibold text-[#2C2416]">Total</span>
                  <span className="font-sans text-base font-bold text-[#2C2416]">{formatPrice(total)}</span>
                </div>
              </div>

              {!checkoutOpen ? (
                <button onClick={() => setCheckoutOpen(true)} className="w-full bg-primary text-white font-sans font-semibold py-3.5 rounded-xl hover:bg-primary/90 transition-all active:scale-95">
                  Proceed to Checkout
                </button>
              ) : (
                <form onSubmit={handlePlaceOrder} className="space-y-3">
                  <div>
                    <label className="font-sans text-xs font-medium text-[#2C2416] mb-1 block">Shipping Address</label>
                    <textarea
                      value={address}
                      onChange={e => setAddress(e.target.value)}
                      placeholder="Enter your full shipping address..."
                      rows={3}
                      className="w-full px-3 py-2 rounded-xl bg-[#DDE6D0] border border-[#DDE6D0] font-sans text-sm text-[#2C2416] placeholder-[#6B5A3E] outline-none focus:ring-2 focus:ring-primary/30 resize-none"
                      required
                    />
                  </div>
                  <button type="submit" disabled={createOrder.isPending} className="w-full bg-primary text-white font-sans font-semibold py-3.5 rounded-xl hover:bg-primary/90 transition-all active:scale-95 disabled:opacity-60">
                    {createOrder.isPending ? "Placing Order..." : "Place Order"}
                  </button>
                  <button type="button" onClick={() => setCheckoutOpen(false)} className="w-full font-sans text-sm text-[#6B5A3E] hover:text-primary transition-colors py-1">Cancel</button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
