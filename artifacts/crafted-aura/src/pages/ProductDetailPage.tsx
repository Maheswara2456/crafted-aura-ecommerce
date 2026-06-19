import { useState } from "react";
import { useParams, useLocation } from "wouter";
import { ChevronRight, Star, ShoppingCart, Zap, Minus, Plus, Package, Truck, RotateCcw } from "lucide-react";
import { useGetProduct, useGetProductReviews, useAddToCart, useCreateReview, getGetCartQueryKey, getGetProductReviewsQueryKey, getGetProductQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { isLoggedIn, getCurrentUser } from "@/lib/auth";
import { formatPrice, formatDate } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const productId = Number(id);
  const [, navigate] = useLocation();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const [selectedImg, setSelectedImg] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<"description" | "details" | "reviews">("description");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");

  const { data: product, isLoading } = useGetProduct(productId, { query: { enabled: !!productId, queryKey: getGetProductQueryKey(productId) } });
  const { data: reviews = [] } = useGetProductReviews(productId, { query: { enabled: !!productId, queryKey: getGetProductReviewsQueryKey(productId) } });
  const addToCart = useAddToCart();
  const createReview = useCreateReview();

  function handleAddToCart() {
    if (!isLoggedIn()) { navigate("/login"); return; }
    addToCart.mutate({ data: { productId, quantity } }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetCartQueryKey() });
        toast({ title: "Added to cart", description: `${quantity}x ${product?.name}` });
      },
    });
  }

  function handleBuyNow() {
  if (!isLoggedIn()) {
    navigate("/login");
    return;
  }

  navigate(
    `/checkout?productId=${productId}&quantity=${quantity}`
  );
}

 function handleSubmitReview(e: React.FormEvent) {
  e.preventDefault();

  if (!isLoggedIn()) {
    navigate("/login");
    return;
  }
console.log("productId =", productId);
console.log("rating =", reviewRating);
console.log("comment =", reviewComment);
  createReview.mutate(
    {
      id: productId,
      data: {
        rating: reviewRating,
        comment: reviewComment,
      },
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: getGetProductReviewsQueryKey(productId),
        });

        queryClient.invalidateQueries({
          queryKey: getGetProductQueryKey(productId),
        });

        setReviewComment("");
        setReviewRating(5);

        toast({
          title: "Review posted",
          description: "Thank you for your feedback!",
        });
      },

      onError: (error: any) => {
  console.error("Review Error:", error);

  toast({
    title: "Review failed",
    description:
      error?.message ||
      "Could not post review",
  });
},
    }
  );
}
  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#DDE6D0] animate-pulse">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="aspect-square bg-[#F5F0E8] rounded-3xl" />
            <div className="space-y-4">
              <div className="h-8 bg-[#F5F0E8] rounded w-3/4" />
              <div className="h-4 bg-[#F5F0E8] rounded w-1/2" />
              <div className="h-6 bg-[#F5F0E8] rounded w-1/3" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) return <div className="min-h-screen bg-[#DDE6D0] flex items-center justify-center"><p className="font-serif text-2xl text-[#2C2416]">Product not found</p></div>;

  const images = product.images?.length ? product.images : ["https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80"];
  const discount = product.originalPrice ? Math.round((1 - product.price / product.originalPrice) * 100) : null;

  return (
    <div className="min-h-screen bg-[#DDE6D0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-sans text-[#6B5A3E] mb-8">
          <a href="/" className="hover:text-primary">Home</a>
          <ChevronRight size={12} />
          <a href={`/${product.category}`} className="hover:text-primary capitalize">{product.category}</a>
          <ChevronRight size={12} />
          <span className="text-[#2C2416] line-clamp-1">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden bg-[#F5F0E8] shadow-md">
              <img src={images[selectedImg]} alt={product.name} className="w-full h-full object-cover transition-all duration-500" />
            </div>
            {images.length > 1 && (
              <div className="flex gap-3">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImg(i)}
                    className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${selectedImg === i ? "border-primary shadow-md" : "border-transparent opacity-60 hover:opacity-100"}`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="fade-in">
            <p className="font-sans text-xs text-[#8B6914] tracking-widest uppercase mb-2">{product.category}</p>
            <h1 className="font-serif text-3xl lg:text-4xl font-bold text-[#2C2416] mb-4 leading-tight">{product.name}</h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-5">
              <div className="flex items-center gap-0.5">
                {[1,2,3,4,5].map(s => (
                  <Star key={s} size={16} className={s <= Math.round(product.rating) ? "fill-primary text-primary" : "text-[#DDE6D0] fill-[#DDE6D0]"} />
                ))}
              </div>
              <span className="font-sans text-sm text-[#2C2416] font-medium">{product.rating}</span>
              <span className="font-sans text-sm text-[#6B5A3E]">({reviews.length} reviews)</span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-3 mb-6">
              <span className="font-sans text-3xl font-bold text-[#2C2416]">{formatPrice(product.price)}</span>
              {product.originalPrice && <span className="font-sans text-xl text-[#6B5A3E] line-through">{formatPrice(product.originalPrice)}</span>}
              {discount && <span className="font-sans text-sm font-semibold text-white bg-primary px-2 py-0.5 rounded-lg">-{discount}%</span>}
            </div>

            <p className="font-sans text-sm text-[#6B5A3E] leading-relaxed mb-6">{product.description}</p>

            {/* Quantity */}
            <div className="flex items-center gap-4 mb-6">
              <span className="font-sans text-sm font-medium text-[#2C2416]">Quantity</span>
              <div className="flex items-center gap-2 bg-[#F5F0E8] rounded-xl p-1">
                <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="w-8 h-8 rounded-lg bg-[#DDE6D0] flex items-center justify-center hover:bg-primary/10 transition-colors">
                  <Minus size={14} className="text-[#2C2416]" />
                </button>
                <span className="font-sans text-sm font-semibold text-[#2C2416] w-8 text-center">{quantity}</span>
                <button onClick={() => setQuantity(q => Math.min(product.stock, q + 1))} className="w-8 h-8 rounded-lg bg-[#DDE6D0] flex items-center justify-center hover:bg-primary/10 transition-colors">
                  <Plus size={14} className="text-[#2C2416]" />
                </button>
              </div>
              <span className="font-sans text-xs text-[#6B5A3E]">{product.stock} in stock</span>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 mb-8">
              <button onClick={handleAddToCart} disabled={addToCart.isPending || product.stock === 0} className="flex-1 flex items-center justify-center gap-2 bg-[#2C2416] text-white font-sans font-medium py-3.5 rounded-xl hover:bg-primary transition-all duration-200 active:scale-95 disabled:opacity-50">
                <ShoppingCart size={18} /> Add to Cart
              </button>
              <button onClick={handleBuyNow} disabled={product.stock === 0} className="flex-1 flex items-center justify-center gap-2 bg-primary text-white font-sans font-medium py-3.5 rounded-xl hover:bg-primary/90 transition-all duration-200 active:scale-95 disabled:opacity-50">
                <Zap size={18} /> Buy Now
              </button>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-4 text-xs font-sans text-[#6B5A3E]">
              <span className="flex items-center gap-1.5"><Package size={13} className="text-primary" /> Premium Quality</span>
              <span className="flex items-center gap-1.5"><Truck size={13} className="text-primary" /> Free Delivery</span>
              <span className="flex items-center gap-1.5"><RotateCcw size={13} className="text-primary" /> Easy Returns</span>
            </div>

            {product.tags?.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2">
                {product.tags.map(tag => (
                  <span key={tag} className="font-sans text-xs px-3 py-1 bg-[#DDE6D0] text-[#6B5A3E] rounded-full">{tag}</span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-[#F5F0E8] rounded-3xl p-6 shadow-sm">
          <div className="flex gap-1 border-b border-[#DDE6D0] mb-6">
            {(["description", "details", "reviews"] as const).map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)} className={`px-5 py-2.5 font-sans text-sm font-medium rounded-t-xl transition-colors capitalize ${activeTab === tab ? "bg-[#DDE6D0] text-primary border-b-2 border-primary" : "text-[#6B5A3E] hover:text-[#2C2416]"}`}>
                {tab} {tab === "reviews" && `(${reviews.length})`}
              </button>
            ))}
          </div>

          {activeTab === "description" && (
            <div className="prose prose-sm max-w-none text-[#2C2416]">
              <p className="font-sans text-sm text-[#6B5A3E] leading-relaxed">{product.description}</p>
            </div>
          )}

          {activeTab === "details" && (
            <div className="grid grid-cols-2 gap-4 max-w-md">
              {[
                ["Category", product.category],
                ["Subcategory", product.subcategory ?? "—"],
                ["Stock", `${product.stock} units`],
                ["Rating", `${product.rating} / 5`],
              ].map(([k, v]) => (
                <div key={k}>
                  <p className="font-sans text-xs text-[#6B5A3E] uppercase tracking-wider mb-1">{k}</p>
                  <p className="font-sans text-sm font-medium text-[#2C2416] capitalize">{v}</p>
                </div>
              ))}
            </div>
          )}

          {activeTab === "reviews" && (
            <div>
              {reviews.length === 0 ? (
                <p className="font-sans text-sm text-[#6B5A3E] mb-6">No reviews yet. Be the first to review!</p>
              ) : (
                <div className="space-y-4 mb-8">
                  {reviews.map(r => (
                    <div key={r.id} className="bg-[#DDE6D0]/50 rounded-2xl p-5">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <span className="font-sans text-sm font-semibold text-[#2C2416]">{r.userName}</span>
                          <span className="font-sans text-xs text-[#6B5A3E] ml-2">{formatDate(r.createdAt)}</span>
                        </div>
                        <div className="flex gap-0.5">
                          {[1,2,3,4,5].map(s => <Star key={s} size={12} className={s <= r.rating ? "fill-primary text-primary" : "text-[#DDE6D0] fill-[#DDE6D0]"} />)}
                        </div>
                      </div>
                      <p className="font-sans text-sm text-[#6B5A3E]">{r.comment}</p>
                    </div>
                  ))}
                </div>
              )}

              {isLoggedIn() && (
                <form onSubmit={handleSubmitReview} className="border-t border-[#DDE6D0] pt-6">
                  <h4 className="font-serif text-lg font-semibold text-[#2C2416] mb-4">Write a Review</h4>
                  <div className="mb-4">
                    <p className="font-sans text-sm text-[#2C2416] mb-2">Your Rating</p>
                    <div className="flex gap-1">
                      {[1,2,3,4,5].map(s => (
                        <button key={s} type="button" onClick={() => setReviewRating(s)} className="transition-transform hover:scale-110">
                          <Star size={24} className={s <= reviewRating ? "fill-primary text-primary" : "text-[#DDE6D0] fill-[#DDE6D0]"} />
                        </button>
                      ))}
                    </div>
                  </div>
                  <textarea
                    value={reviewComment}
                    onChange={e => setReviewComment(e.target.value)}
                    placeholder="Share your experience with this product..."
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl bg-[#DDE6D0] border border-[#DDE6D0] font-sans text-sm text-[#2C2416] placeholder-[#6B5A3E] outline-none focus:ring-2 focus:ring-primary/30 resize-none mb-4"
                  />
                  <button type="submit" disabled={createReview.isPending || !reviewComment.trim()} className="bg-primary text-white font-sans font-medium px-6 py-2.5 rounded-xl hover:bg-primary/90 transition-colors disabled:opacity-50">
                    {createReview.isPending ? "Posting..." : "Post Review"}
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
