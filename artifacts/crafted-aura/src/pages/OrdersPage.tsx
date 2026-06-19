import { Link, useLocation } from "wouter";
import { Package, ChevronRight, Clock } from "lucide-react";
import { useListOrders } from "@workspace/api-client-react";
import { isLoggedIn } from "@/lib/auth";
import { formatPrice, formatDate } from "@/lib/utils";

const STATUS_STYLES: Record<string, string> = {
  pending: "bg-amber-100 text-amber-700",
  confirmed: "bg-blue-100 text-blue-700",
  processing: "bg-purple-100 text-purple-700",
  shipped: "bg-teal-100 text-teal-700",
  delivered: "bg-green-100 text-green-700",
  cancelled: "bg-red-100 text-red-600",
};

export default function OrdersPage() {
  const [, navigate] = useLocation();
  const { data: orders = [], isLoading } = useListOrders({
  query: {
    queryKey: ["orders"],
    enabled: isLoggedIn(),
  },
});

  if (!isLoggedIn()) {
    return (
      <div className="min-h-screen bg-[#DDE6D0] flex items-center justify-center">
        <div className="text-center">
          <Package size={48} className="mx-auto mb-4 text-primary opacity-40" />
          <h2 className="font-serif text-2xl text-[#2C2416] mb-2">Please log in</h2>
          <Link href="/login" className="bg-primary text-white font-sans font-medium px-6 py-3 rounded-xl hover:bg-primary/90 transition-colors">Login</Link>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return <div className="min-h-screen bg-[#DDE6D0] flex items-center justify-center"><div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" /></div>;
  }

  return (
    <div className="min-h-screen bg-[#DDE6D0]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8">
          <h1 className="font-serif text-4xl font-bold text-[#2C2416]">My Orders</h1>
          <p className="font-sans text-sm text-[#6B5A3E] mt-1">Track and manage your order history</p>
        </div>

        {orders.length === 0 ? (
          <div className="bg-[#F5F0E8] rounded-3xl p-16 text-center shadow-sm">
            <Package size={64} className="mx-auto mb-4 text-primary opacity-30" />
            <h2 className="font-serif text-2xl text-[#2C2416] mb-2">No orders yet</h2>
            <p className="font-sans text-sm text-[#6B5A3E] mb-8">Start shopping to see your orders here</p>
            <Link href="/furniture" className="inline-flex items-center gap-2 bg-primary text-white font-sans font-medium px-6 py-3 rounded-xl hover:bg-primary/90">
              Browse Collection <ChevronRight size={16} />
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {[...orders].reverse().map((order, i) => (
              <div key={order.id} className="bg-[#F5F0E8] rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-300 fade-in cursor-pointer" style={{ animationDelay: `${i * 0.05}s` }} onClick={() => navigate(`/orders/${order.id}`)}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-sans text-sm font-semibold text-[#2C2416]">Order #{order.id}</h3>
                      <span className={`font-sans text-xs font-medium px-2.5 py-0.5 rounded-full capitalize ${STATUS_STYLES[order.status] ?? "bg-gray-100 text-gray-600"}`}>
                        {order.status}
                      </span>
                    </div>
                    <p className="font-sans text-xs text-[#6B5A3E] mt-0.5 flex items-center gap-1">
                      <Clock size={11} /> {formatDate(order.createdAt)}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-sans text-base font-bold text-[#2C2416]">{formatPrice(order.total)}</span>
                    <ChevronRight size={16} className="text-[#6B5A3E]" />
                  </div>
                </div>

                {/* Items preview */}
                <div className="flex gap-2 overflow-hidden">
                  {order.items.slice(0, 4).map((item: any) => (
                    <img
                      key={item.id}
                      src={item.product?.images?.[0] || "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=80&q=80"}
                      alt={item.product?.name}
                      className="w-12 h-12 rounded-xl object-cover border border-[#DDE6D0]"
                    />
                  ))}
                  {order.items.length > 4 && (
                    <div className="w-12 h-12 rounded-xl bg-[#DDE6D0] flex items-center justify-center">
                      <span className="font-sans text-xs text-[#6B5A3E]">+{order.items.length - 4}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
