import { useParams, Link } from "wouter";
import { ChevronRight, Package, Truck, CheckCircle, Clock, XCircle } from "lucide-react";
import { useGetOrder, getGetOrderQueryKey } from "@workspace/api-client-react";
import { formatPrice, formatDate } from "@/lib/utils";

const STATUS_STEPS = ["pending", "confirmed", "processing", "shipped", "delivered"];
const STATUS_STYLES: Record<string, string> = {
  pending: "bg-amber-100 text-amber-700",
  confirmed: "bg-blue-100 text-blue-700",
  processing: "bg-purple-100 text-purple-700",
  shipped: "bg-teal-100 text-teal-700",
  delivered: "bg-green-100 text-green-700",
  cancelled: "bg-red-100 text-red-600",
};

export default function OrderDetailPage() {
  const { id } = useParams<{ id: string }>();
  const orderId = parseInt(id ?? "0");

  const { data: order, isLoading } = useGetOrder(orderId, { query: { enabled: !!orderId, queryKey: getGetOrderQueryKey(orderId) } });

  if (isLoading) {
    return <div className="min-h-screen bg-[#DDE6D0] flex items-center justify-center"><div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" /></div>;
  }
  if (!order) return <div className="min-h-screen bg-[#DDE6D0] flex items-center justify-center"><p className="font-serif text-2xl text-[#2C2416]">Order not found</p></div>;

  const currentStep = order.status === "cancelled" ? -1 : STATUS_STEPS.indexOf(order.status);

  return (
    <div className="min-h-screen bg-[#DDE6D0]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-sans text-[#6B5A3E] mb-8">
          <Link href="/orders" className="hover:text-primary">Orders</Link>
          <ChevronRight size={12} />
          <span className="text-[#2C2416]">Order #{order.id}</span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-8">
          <div>
            <h1 className="font-serif text-3xl font-bold text-[#2C2416]">Order #{order.id}</h1>
            <p className="font-sans text-sm text-[#6B5A3E] mt-0.5">Placed on {formatDate(order.createdAt)}</p>
          </div>
          <span className={`font-sans text-sm font-semibold px-4 py-1.5 rounded-full capitalize ${STATUS_STYLES[order.status] ?? "bg-gray-100 text-gray-600"}`}>
            {order.status}
          </span>
        </div>

        {/* Status tracker */}
        {order.status !== "cancelled" && (
          <div className="bg-[#F5F0E8] rounded-2xl p-6 shadow-sm mb-6">
            <h3 className="font-sans text-sm font-semibold text-[#2C2416] mb-5">Order Tracking</h3>
            <div className="flex items-center">
              {STATUS_STEPS.map((step, i) => (
                <div key={step} className="flex items-center flex-1">
                  <div className="flex flex-col items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-sans font-semibold transition-all ${i <= currentStep ? "bg-primary text-white" : "bg-[#DDE6D0] text-[#6B5A3E]"}`}>
                      {i < currentStep ? <CheckCircle size={16} /> : i + 1}
                    </div>
                    <span className="font-sans text-xs text-[#6B5A3E] mt-1.5 capitalize hidden sm:block text-center">{step}</span>
                  </div>
                  {i < STATUS_STEPS.length - 1 && (
                    <div className={`flex-1 h-0.5 mx-1 ${i < currentStep ? "bg-primary" : "bg-[#DDE6D0]"}`} />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {order.status === "cancelled" && (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-4 mb-6 flex items-center gap-3">
            <XCircle size={20} className="text-red-500 flex-shrink-0" />
            <p className="font-sans text-sm text-red-700">This order has been cancelled.</p>
          </div>
        )}

        {/* Items */}
        <div className="bg-[#F5F0E8] rounded-2xl shadow-sm mb-6">
          <div className="p-5 border-b border-[#DDE6D0]">
            <h3 className="font-sans text-sm font-semibold text-[#2C2416]">Items Ordered ({order.items.length})</h3>
          </div>
          <div className="divide-y divide-[#DDE6D0]">
            {order.items.map((item: any) => (
              <div key={item.id} className="flex gap-4 p-5">
                <img src={item.product?.images?.[0] || "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=100&q=80"} alt={item.product?.name} className="w-16 h-16 rounded-xl object-cover flex-shrink-0" />
                <div className="flex-1">
                  <Link href={`/products/${item.productId}`} className="font-sans text-sm font-semibold text-[#2C2416] hover:text-primary transition-colors">{item.product?.name}</Link>
                  <p className="font-sans text-xs text-[#6B5A3E] mt-0.5">Qty: {item.quantity}</p>
                </div>
                <div className="text-right">
                  <p className="font-sans text-sm font-bold text-[#2C2416]">{formatPrice(item.price * item.quantity)}</p>
                  <p className="font-sans text-xs text-[#6B5A3E]">{formatPrice(item.price)} each</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Summary */}
          <div className="bg-[#F5F0E8] rounded-2xl p-5 shadow-sm">
            <h3 className="font-sans text-sm font-semibold text-[#2C2416] mb-4">Order Summary</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="font-sans text-sm text-[#6B5A3E]">Subtotal</span>
                <span className="font-sans text-sm text-[#2C2416]">{formatPrice(order.total)}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-sans text-sm text-[#6B5A3E]">Shipping</span>
                <span className="font-sans text-sm text-[#2C2416]">Free</span>
              </div>
              <div className="border-t border-[#DDE6D0] pt-2 flex justify-between">
                <span className="font-sans text-sm font-semibold text-[#2C2416]">Total</span>
                <span className="font-sans text-sm font-bold text-[#2C2416]">{formatPrice(order.total)}</span>
              </div>
            </div>
          </div>

          {/* Address */}
          {order.shippingAddress && (
            <div className="bg-[#F5F0E8] rounded-2xl p-5 shadow-sm">
              <h3 className="font-sans text-sm font-semibold text-[#2C2416] mb-4 flex items-center gap-2">
                <Truck size={14} /> Shipping Address
              </h3>
              <p className="font-sans text-sm text-[#6B5A3E] leading-relaxed">{order.shippingAddress}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
