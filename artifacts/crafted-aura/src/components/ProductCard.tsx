import { Link, useLocation } from "wouter";
import { ShoppingCart, Star } from "lucide-react";
import {
  useAddToCart,
  getGetCartQueryKey,
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { isLoggedIn } from "@/lib/auth";
import { formatPrice } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number | null;
  images: string[];
  rating: number;
  reviewCount: number;
  category: string;
}

export default function ProductCard({
  product,
}: {
  product: Product;
}) {
  const [, navigate] = useLocation();
  const queryClient = useQueryClient();
  const addToCart = useAddToCart();
  const { toast } = useToast();

  function handleAddToCart(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();

    if (!isLoggedIn()) {
      navigate("/login");
      return;
    }

    addToCart.mutate(
      {
        data: {
          productId: product.id,
          quantity: 1,
        },
      },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({
            queryKey: getGetCartQueryKey(),
          });

          toast({
            title: "Added to cart",
            description: product.name,
          });
        },
      }
    );
  }

  const img =
    product.images?.[0] ||
    "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80";

  const discount = product.originalPrice
    ? Math.round(
        (1 - product.price / product.originalPrice) * 100
      )
    : null;

  return (
    <Link href={`/products/${product.id}`}>
      <div className="group bg-[#F5F0E8] rounded-xl overflow-hidden cursor-pointer border border-[#DDE6D0] shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">

       <div className="relative overflow-hidden h-46 rounded-t-xl">
          <img
            src={img}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />

          {discount && (
            <span className="absolute top-2 left-2 bg-primary text-white text-[11px] font-semibold px-2 py-1 rounded-md shadow-sm">
              -{discount}%
            </span>
          )}

          <button
            onClick={handleAddToCart}
            disabled={addToCart.isPending}
            className="absolute bottom-2 right-2 bg-[#2C2416] text-white p-2 rounded-lg shadow-md transition-all duration-300 hover:bg-primary"
          >
            <ShoppingCart size={15} />
          </button>
        </div>

        <div className="p-3">
          <p className="text-[11px] uppercase tracking-wider text-[#6B5A3E] mb-1">
            {product.category}
          </p>

          <h3 className="font-serif text-[17px] font-semibold text-[#2C2416] line-clamp-2 min-h-3 eading-snug mb-2">
            {product.name}
          </h3>
          <div className="flex items-center gap-1 mb-2">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star
                key={s}
                size={10}
                className={
                  s <= Math.round(product.rating)
                    ? "fill-primary text-primary"
                    : "fill-[#DDE6D0] text-[#DDE6D0]"
                }
              />
            ))}

            <span className="text-xs text-[#6B5A3E] ml-1">
              ({product.reviewCount})
            </span>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-semibold text-[#2C2416] text-lg">
              {formatPrice(product.price)}
            </span>

            {product.originalPrice && (
              <span className="text-sm text-[#8D7A5F] line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>
        </div>

      </div>
    </Link>
  );
}