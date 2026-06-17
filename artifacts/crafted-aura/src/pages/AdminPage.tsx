import { useState } from "react";
import { useLocation } from "wouter";
import { Plus, Pencil, Trash2, Package, ShoppingBag, ChevronDown } from "lucide-react";
import {
  useListProducts, useCreateProduct, useUpdateProduct, useDeleteProduct,
  useListAllOrders, useUpdateOrderStatus,
  getListProductsQueryKey, getListAllOrdersQueryKey,
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { getCurrentUser } from "@/lib/auth";
import { formatPrice, formatDate } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

const STATUS_OPTIONS = ["pending", "confirmed", "processing", "shipped", "delivered", "cancelled"];
const STATUS_STYLES: Record<string, string> = {
  pending: "bg-amber-100 text-amber-700", confirmed: "bg-blue-100 text-blue-700",
  processing: "bg-purple-100 text-purple-700", shipped: "bg-teal-100 text-teal-700",
  delivered: "bg-green-100 text-green-700", cancelled: "bg-red-100 text-red-600",
};

interface ProductForm { name: string; description: string; price: string; originalPrice: string; category: string; images: string; stock: string; featured: boolean; tags: string; }
const emptyForm: ProductForm = { name: "", description: "", price: "", originalPrice: "", category: "furniture", images: "", stock: "10", featured: false, tags: "" };

export default function AdminPage() {
  const [, navigate] = useLocation();
  const user = getCurrentUser();
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const [tab, setTab] = useState<"products" | "orders">("products");
  const [formOpen, setFormOpen] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [form, setForm] = useState<ProductForm>(emptyForm);

  const { data: productsData } = useListProducts({ limit: 100 });
  const { data: orders = [] } = useListAllOrders();
  const createProduct = useCreateProduct();
  const updateProduct = useUpdateProduct();
  const deleteProduct = useDeleteProduct();
  const updateStatus = useUpdateOrderStatus();

  if (!user || user.role !== "admin") {
    return (
      <div className="min-h-screen bg-[#DDE6D0] flex items-center justify-center">
        <div className="text-center">
          <h2 className="font-serif text-2xl text-[#2C2416] mb-2">Access Denied</h2>
          <p className="font-sans text-sm text-[#6B5A3E] mb-4">You need admin privileges to view this page</p>
          <button onClick={() => navigate("/")} className="bg-primary text-white font-sans font-medium px-6 py-3 rounded-xl">Go Home</button>
        </div>
      </div>
    );
  }

  const products = productsData?.products ?? [];

  function openEdit(p: any) {
    setEditId(p.id);
    setForm({ name: p.name, description: p.description, price: String(p.price), originalPrice: p.originalPrice ? String(p.originalPrice) : "", category: p.category, images: (p.images ?? []).join("\n"), stock: String(p.stock), featured: p.featured, tags: (p.tags ?? []).join(", ") });
    setFormOpen(true);
  }

  function handleDelete(id: number) {
    if (!confirm("Delete this product?")) return;
    deleteProduct.mutate({ params: { id } }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListProductsQueryKey() });
        toast({ title: "Product deleted" });
      },
    });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const payload = {
      name: form.name, description: form.description,
      price: parseFloat(form.price),
      originalPrice: form.originalPrice ? parseFloat(form.originalPrice) : null,
      category: form.category,
      images: form.images.split("\n").map(s => s.trim()).filter(Boolean),
      stock: parseInt(form.stock),
      featured: form.featured,
      tags: form.tags.split(",").map(s => s.trim()).filter(Boolean),
    };
    if (editId) {
      updateProduct.mutate({ params: { id: editId }, data: payload }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListProductsQueryKey() });
          toast({ title: "Product updated" });
          setFormOpen(false); setEditId(null); setForm(emptyForm);
        },
      });
    } else {
      createProduct.mutate({ data: payload as any }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListProductsQueryKey() });
          toast({ title: "Product created" });
          setFormOpen(false); setForm(emptyForm);
        },
      });
    }
  }

  function handleStatusChange(orderId: number, status: string) {
    updateStatus.mutate({ params: { id: orderId }, data: { status: status as any } }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListAllOrdersQueryKey() });
        toast({ title: "Order status updated" });
      },
    });
  }

  return (
    <div className="min-h-screen bg-[#DDE6D0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8">
          <h1 className="font-serif text-4xl font-bold text-[#2C2416]">Admin Panel</h1>
          <p className="font-sans text-sm text-[#6B5A3E] mt-1">Manage products and orders</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          {[
            { key: "products", label: "Products", icon: Package, count: products.length },
            { key: "orders", label: "Orders", icon: ShoppingBag, count: orders.length },
          ].map(t => (
            <button key={t.key} onClick={() => setTab(t.key as any)} className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-sans text-sm font-medium transition-colors ${tab === t.key ? "bg-primary text-white" : "bg-[#F5F0E8] text-[#2C2416] hover:bg-[#DDE6D0]"}`}>
              <t.icon size={15} /> {t.label}
              <span className={`text-xs px-1.5 py-0.5 rounded-md ${tab === t.key ? "bg-white/20" : "bg-[#DDE6D0]"}`}>{t.count}</span>
            </button>
          ))}
        </div>

        {tab === "products" && (
          <div>
            <div className="flex justify-between items-center mb-4">
              <p className="font-sans text-sm text-[#6B5A3E]">{products.length} products total</p>
              <button onClick={() => { setFormOpen(true); setEditId(null); setForm(emptyForm); }} className="flex items-center gap-2 bg-primary text-white font-sans text-sm font-medium px-4 py-2.5 rounded-xl hover:bg-primary/90 transition-colors">
                <Plus size={15} /> Add Product
              </button>
            </div>

            {formOpen && (
              <div className="bg-[#F5F0E8] rounded-2xl p-6 shadow-md mb-6 fade-in">
                <h3 className="font-serif text-xl font-bold text-[#2C2416] mb-5">{editId ? "Edit Product" : "Add New Product"}</h3>
                <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { label: "Product Name", key: "name", type: "text", required: true },
                    { label: "Category", key: "category", type: "text", required: true },
                    { label: "Price (₹)", key: "price", type: "number", required: true },
                    { label: "Original Price (₹)", key: "originalPrice", type: "number" },
                    { label: "Stock", key: "stock", type: "number", required: true },
                    { label: "Tags (comma-separated)", key: "tags", type: "text" },
                  ].map(f => (
                    <div key={f.key}>
                      <label className="font-sans text-xs font-medium text-[#2C2416] uppercase tracking-wider mb-1.5 block">{f.label}</label>
                      <input
                        type={f.type}
                        value={(form as any)[f.key]}
                        onChange={e => setForm(prev => ({ ...prev, [f.key]: f.type === "number" ? e.target.value : e.target.value }))}
                        required={f.required}
                        className="w-full px-3 py-2.5 rounded-xl bg-[#DDE6D0] border border-[#DDE6D0] font-sans text-sm text-[#2C2416] outline-none focus:ring-2 focus:ring-primary/30"
                      />
                    </div>
                  ))}
                  <div className="sm:col-span-2">
                    <label className="font-sans text-xs font-medium text-[#2C2416] uppercase tracking-wider mb-1.5 block">Description</label>
                    <textarea value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} rows={3} required className="w-full px-3 py-2.5 rounded-xl bg-[#DDE6D0] border border-[#DDE6D0] font-sans text-sm text-[#2C2416] outline-none focus:ring-2 focus:ring-primary/30 resize-none" />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="font-sans text-xs font-medium text-[#2C2416] uppercase tracking-wider mb-1.5 block">Image URLs (one per line)</label>
                    <textarea value={form.images} onChange={e => setForm(p => ({ ...p, images: e.target.value }))} rows={2} placeholder="https://..." className="w-full px-3 py-2.5 rounded-xl bg-[#DDE6D0] border border-[#DDE6D0] font-sans text-sm text-[#2C2416] outline-none focus:ring-2 focus:ring-primary/30 resize-none" />
                  </div>
                  <div className="flex items-center gap-2">
                    <input type="checkbox" id="featured" checked={form.featured} onChange={e => setForm(p => ({ ...p, featured: e.target.checked }))} className="w-4 h-4 accent-primary" />
                    <label htmlFor="featured" className="font-sans text-sm text-[#2C2416]">Featured product</label>
                  </div>
                  <div className="sm:col-span-2 flex gap-3">
                    <button type="submit" disabled={createProduct.isPending || updateProduct.isPending} className="bg-primary text-white font-sans font-medium px-6 py-2.5 rounded-xl hover:bg-primary/90 transition-colors disabled:opacity-60">
                      {editId ? "Update Product" : "Create Product"}
                    </button>
                    <button type="button" onClick={() => { setFormOpen(false); setEditId(null); }} className="font-sans text-sm text-[#6B5A3E] hover:text-primary px-4 py-2.5 rounded-xl hover:bg-[#DDE6D0] transition-colors">Cancel</button>
                  </div>
                </form>
              </div>
            )}

            <div className="bg-[#F5F0E8] rounded-2xl shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-[#DDE6D0]/50">
                      <th className="text-left px-5 py-3 font-sans text-xs font-semibold text-[#6B5A3E] uppercase tracking-wider">Product</th>
                      <th className="text-left px-5 py-3 font-sans text-xs font-semibold text-[#6B5A3E] uppercase tracking-wider">Category</th>
                      <th className="text-left px-5 py-3 font-sans text-xs font-semibold text-[#6B5A3E] uppercase tracking-wider">Price</th>
                      <th className="text-left px-5 py-3 font-sans text-xs font-semibold text-[#6B5A3E] uppercase tracking-wider">Stock</th>
                      <th className="text-left px-5 py-3 font-sans text-xs font-semibold text-[#6B5A3E] uppercase tracking-wider">Featured</th>
                      <th className="text-right px-5 py-3 font-sans text-xs font-semibold text-[#6B5A3E] uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#DDE6D0]">
                    {products.map(p => (
                      <tr key={p.id} className="hover:bg-[#DDE6D0]/30 transition-colors">
                        <td className="px-5 py-3 flex items-center gap-3">
                          <img src={p.images?.[0] || "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=60&q=80"} alt={p.name} className="w-10 h-10 rounded-lg object-cover flex-shrink-0" />
                          <span className="font-sans text-sm font-medium text-[#2C2416] line-clamp-1">{p.name}</span>
                        </td>
                        <td className="px-5 py-3 font-sans text-sm text-[#6B5A3E] capitalize">{p.category}</td>
                        <td className="px-5 py-3 font-sans text-sm font-medium text-[#2C2416]">{formatPrice(p.price)}</td>
                        <td className="px-5 py-3 font-sans text-sm text-[#6B5A3E]">{p.stock}</td>
                        <td className="px-5 py-3"><span className={`font-sans text-xs px-2 py-0.5 rounded-full ${p.featured ? "bg-primary/10 text-primary" : "bg-[#DDE6D0] text-[#6B5A3E]"}`}>{p.featured ? "Yes" : "No"}</span></td>
                        <td className="px-5 py-3 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button onClick={() => openEdit(p)} className="p-1.5 text-[#6B5A3E] hover:text-primary hover:bg-[#DDE6D0] rounded-lg transition-colors"><Pencil size={14} /></button>
                            <button onClick={() => handleDelete(p.id)} className="p-1.5 text-[#6B5A3E] hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={14} /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {tab === "orders" && (
          <div className="bg-[#F5F0E8] rounded-2xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-[#DDE6D0]/50">
                    <th className="text-left px-5 py-3 font-sans text-xs font-semibold text-[#6B5A3E] uppercase tracking-wider">Order</th>
                    <th className="text-left px-5 py-3 font-sans text-xs font-semibold text-[#6B5A3E] uppercase tracking-wider">Date</th>
                    <th className="text-left px-5 py-3 font-sans text-xs font-semibold text-[#6B5A3E] uppercase tracking-wider">Items</th>
                    <th className="text-left px-5 py-3 font-sans text-xs font-semibold text-[#6B5A3E] uppercase tracking-wider">Total</th>
                    <th className="text-left px-5 py-3 font-sans text-xs font-semibold text-[#6B5A3E] uppercase tracking-wider">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DDE6D0]">
                  {[...orders].reverse().map((order: any) => (
                    <tr key={order.id} className="hover:bg-[#DDE6D0]/30 transition-colors">
                      <td className="px-5 py-3 font-sans text-sm font-semibold text-[#2C2416]">#{order.id}</td>
                      <td className="px-5 py-3 font-sans text-sm text-[#6B5A3E]">{formatDate(order.createdAt)}</td>
                      <td className="px-5 py-3 font-sans text-sm text-[#6B5A3E]">{order.items.length} item{order.items.length !== 1 ? "s" : ""}</td>
                      <td className="px-5 py-3 font-sans text-sm font-semibold text-[#2C2416]">{formatPrice(order.total)}</td>
                      <td className="px-5 py-3">
                        <select
                          value={order.status}
                          onChange={e => handleStatusChange(order.id, e.target.value)}
                          className={`font-sans text-xs font-medium px-2.5 py-1 rounded-full border-0 outline-none capitalize cursor-pointer ${STATUS_STYLES[order.status] ?? "bg-gray-100 text-gray-600"}`}
                        >
                          {STATUS_OPTIONS.map(s => <option key={s} value={s} className="bg-white text-[#2C2416] capitalize">{s}</option>)}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {orders.length === 0 && <div className="text-center py-12"><p className="font-sans text-sm text-[#6B5A3E]">No orders yet</p></div>}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
