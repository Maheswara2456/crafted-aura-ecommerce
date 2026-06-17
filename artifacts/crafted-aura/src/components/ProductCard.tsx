import { Link } from "wouter";
import { ShoppingCart, Star } from "lucide-react";
import { useAddToCart, getGetCartQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { isLoggedIn } from "@/lib/auth";
import { formatPrice } from "@/lib/utils";
import { useLocation } from "wouter";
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

export default function ProductCard({ product }: { product: Product }) {
  const [, navigate] = useLocation();
  const queryClient = useQueryClient();
  const addToCart = useAddToCart();
  const { toast } = useToast();

  function handleAddToCart(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    if (!isLoggedIn()) { navigate("/login"); return; }
    addToCart.mutate(
      { data: { productId: product.id, quantity: 1 } },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getGetCartQueryKey() });
          toast({ title: "Added to cart", description: product.name });
        },
      }
    );
  }

  const img = product.images?.[0] || "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80";
  const discount = product.originalPrice ? Math.round((1 - product.price / product.originalPrice) * 100) : null;

  return (
    <Link href={`/products/${product.id}`}>
      <div className="product-card group bg-[#F5F0E8] rounded-2xl overflow-hidden cursor-pointer border border-[#DDE6D0]/60 shadow-sm hover:shadow-lg">
        <div className="relative overflow-hidden aspect-[4/3]">
          <img src={img} alt={product.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
          {discount && (
            <span className="absolute top-3 left-3 bg-primary text-white text-xs font-sans font-semibold px-2 py-1 rounded-lg">
              -{discount}%
            </span>
          )}
          <button
            onClick={handleAddToCart}
            disabled={addToCart.isPending}
            className="absolute bottom-3 right-3 bg-[#2C2416] text-white p-2.5 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-primary shadow-md active:scale-95"
          >
            <ShoppingCart size={16} />
          </button>
        </div>
        <div className="p-4">
          <p className="font-sans text-xs text-[#6B5A3E] uppercase tracking-wider mb-1">{product.category}</p>
          <h3 className="font-serif text-base font-semibold text-[#2C2416] mb-2 line-clamp-2 leading-snug">{product.name}</h3>
          <div className="flex items-center gap-1 mb-3">
            {[1,2,3,4,5].map(s => (
              <Star key={s} size={11} className={s <= Math.round(product.rating) ? "fill-primary text-primary" : "text-[#DDE6D0] fill-[#DDE6D0]"} />
            ))}
            <span className="font-sans text-xs text-[#6B5A3E] ml-1">({product.reviewCount})</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-sans font-semibold text-[#2C2416] text-base">{formatPrice(product.price)}</span>
            {product.originalPrice && (
              <span className="font-sans text-sm text-[#6B5A3E] line-through">{formatPrice(product.originalPrice)}</span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
