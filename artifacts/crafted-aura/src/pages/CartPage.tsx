import { Link, useLocation } from "wouter";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import {
  useGetCart,
  useUpdateCartItem,
  useRemoveCartItem,
  getGetCartQueryKey,
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { isLoggedIn } from "@/lib/auth";
import { formatPrice } from "@/lib/utils";

export default function CartPage() {
  const [, navigate] = useLocation();
  const queryClient = useQueryClient();

  const { data: cart, isLoading } = useGetCart({
  query: {
    queryKey: ["cart"],
    enabled: isLoggedIn(),
  },
});
  const updateItem = useUpdateCartItem();
  const removeItem = useRemoveCartItem();

  if (!isLoggedIn()) {
    return (
      <div className="min-h-screen bg-[#DDE6D0] flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag
            size={48}
            className="mx-auto mb-4 text-primary opacity-50"
          />

          <h2 className="font-serif text-2xl text-[#2C2416] mb-2">
            Please log in
          </h2>

          <p className="font-sans text-sm text-[#6B5A3E] mb-6">
            You need to be logged in to view your cart
          </p>

          <Link
            href="/login"
            className="bg-primary text-white px-6 py-3 rounded-xl"
          >
            Login
          </Link>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#DDE6D0] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const items = cart?.items ?? [];

  function handleQty(id: number, qty: number) {
    if (qty < 1) return;

    updateItem.mutate(
      {
        id,
        data: {
          quantity: qty,
        },
      },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({
            queryKey: getGetCartQueryKey(),
          });
        },
      }
    );
  }

  function handleRemove(id: number) {
    removeItem.mutate(
      {
        id,
      },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({
            queryKey: getGetCartQueryKey(),
          });
        },
      }
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#DDE6D0] flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag
            size={64}
            className="mx-auto mb-4 text-primary opacity-30"
          />

          <h2 className="font-serif text-3xl text-[#2C2416] mb-2">
            Your cart is empty
          </h2>

          <p className="font-sans text-sm text-[#6B5A3E] mb-8">
            Explore our collection and add something beautiful to your home
          </p>

          <Link
            href="/furniture"
            className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl"
          >
            Browse Collection
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#DDE6D0]">
      <div className="max-w-6xl mx-auto px-4 py-10">

        <div className="mb-8">
          <h1 className="font-serif text-4xl font-bold text-[#2C2416]">
            Your Cart
          </h1>

          <p className="font-sans text-sm text-[#6B5A3E] mt-1">
            Review your items before checkout
          </p>
        </div>

        <div className="space-y-4">

          <div className="hidden sm:grid grid-cols-12 gap-4 px-4 py-2 text-xs font-medium text-[#6B5A3E] uppercase">
            <div className="col-span-6">Product</div>
            <div className="col-span-2 text-center">Price</div>
            <div className="col-span-2 text-center">Quantity</div>
            <div className="col-span-2 text-right">Total</div>
          </div>

          {items.map((item) => (
            <div
              key={item.id}
              className="bg-[#F5F0E8] rounded-2xl p-4 shadow-sm flex gap-4"
            >
              <Link href={`/products/${item.productId}`}>
                <img
                  src={
                    item.product?.images?.[0] ||
                    "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=200&q=80"
                  }
                  alt={item.product?.name}
                  className="w-24 h-24 object-cover rounded-xl"
                />
              </Link>

              <div className="flex-1">
                <div className="flex justify-between mb-2">
                  <Link
                    href={`/products/${item.productId}`}
                    className="font-serif text-xl text-[#2C2416]"
                  >
                    {item.product?.name}
                  </Link>

                  <button
                    onClick={() => handleRemove(item.id)}
                    className="text-red-500"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>

                <p className="text-sm text-[#6B5A3E] mb-3">
                  {item.product?.category}
                </p>

                <div className="flex justify-between items-center">

                  <div className="flex items-center gap-2 bg-[#DDE6D0] rounded-xl p-1">
                    <button
                      onClick={() =>
                        handleQty(item.id, item.quantity - 1)
                      }
                    >
                      <Minus size={14} />
                    </button>

                    <span className="w-6 text-center">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() =>
                        handleQty(item.id, item.quantity + 1)
                      }
                    >
                      <Plus size={14} />
                    </button>
                  </div>

                  <div className="flex flex-col items-end gap-3">

  <div className="text-right">
    <p className="font-bold text-lg">
      {formatPrice(
        (item.product?.price ?? 0) * item.quantity
      )}
    </p>

    <p className="text-xs text-[#6B5A3E]">
      {formatPrice(item.product?.price ?? 0)} each
    </p>
  </div>

  <button
    onClick={() =>
      navigate(
        `/checkout?productId=${item.productId}&quantity=${item.quantity}`
      )
    }
    className="bg-primary text-white px-5 py-2 rounded-xl font-semibold hover:opacity-90 transition"
  >
    Buy Now
  </button>

</div>

                </div>
              </div>
            </div>
          ))}
          <div className="mt-8">
  <Link
    href="/furniture"
    className="inline-flex items-center gap-2 text-[#6B5A3E]"
  >
    <ArrowRight
      size={14}
      className="rotate-180"
    />
    Continue Shopping
  </Link>
</div>

        </div>
      </div>
    </div>
  );
}