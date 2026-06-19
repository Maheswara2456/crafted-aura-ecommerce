import { useLocation } from "wouter";
import { useState, useMemo } from "react";
import {
  useGetProduct,
  useCreateOrder,
  useAddToCart,
  useGetCart,
} from "@workspace/api-client-react";

import { ShoppingCart } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

export default function CheckoutPage() {
  const [, navigate] = useLocation();
  const { toast } = useToast();

  const params = new URLSearchParams(window.location.search);

  const productId = Number(params.get("productId"));
  const quantity = Number(params.get("quantity") || "1");

  const { data: product, isLoading } = useGetProduct(productId);

  const createOrder = useCreateOrder();
  const addToCart = useAddToCart();

const { data: cart } = useGetCart();

const [fullName, setFullName] = useState("");
const [phone, setPhone] = useState("");
const [email, setEmail] = useState("");
const [address, setAddress] = useState("");
const [city, setCity] = useState("");
const [stateName, setStateName] = useState("");
const [pincode, setPincode] = useState("");
const [paymentMethod, setPaymentMethod] = useState("cod");

  const total = useMemo(() => {
    if (!product) return 0;
    return Number(product.price) * quantity;
  }, [product, quantity]);

  function addProductToCart() {
  addToCart.mutate(
    {
      data: {
        productId,
        quantity,
      },
    },
    {
      onSuccess: () => {
        toast({
          title: "Added To Cart",
          description: `${product?.name} added successfully`,
        });
      },

      onError: () => {
        toast({
          title: "Failed",
          description: "Unable to add product",
        });
      },
    }
  );
}

 function placeOrder() {
  if (
    !fullName ||
    !phone ||
    !email ||
    !address ||
    !city ||
    !stateName ||
    !pincode
  ) {
    toast({
      title: "Missing Information",
      description: "Please fill all checkout details",
    });
    return;
  }

  const shippingAddress = `
${fullName}
${phone}
${email}
${address}
${city}
${stateName}
${pincode}
Payment: ${paymentMethod}
`;
if (!cart?.items?.length) {
  toast({
    title: "Cart Empty",
    description: "Please add product to cart before placing order",
  });

  return;
}

  createOrder.mutate(
  {
    data: {
      shippingAddress,
    },
  },
  {
    onSuccess: (data) => {
      console.log("ORDER CREATED:", data);

      toast({
        title: "Order placed",
        description: "Your order was placed successfully",
      });

      navigate("/orders");
    },

    onError: (error) => {
      console.error("ORDER ERROR:", error);

      toast({
        title: "Order Failed",
        description: "Check browser console",
      });
    },
  }
);
}

  if (isLoading) {
    return (
      <div className="container mx-auto py-20 text-center">
        Loading...
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto py-20 text-center">
        Product not found
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#EAF3DF] py-10">
      <div className="container mx-auto max-w-5xl px-4">

        <h1 className="font-serif text-4xl font-bold mb-8 text-[#2C2416]">
          Checkout
        </h1>
        <div className="grid lg:grid-cols-[1.4fr_0.8fr] gap-8">

  <div className="bg-[#F5F0E8] rounded-3xl p-8 shadow-sm">

    <h2 className="font-serif text-3xl font-bold text-[#2C2416] mb-6">
      Shipping Information
    </h2>

    <div className="grid md:grid-cols-2 gap-4">

      <input
        placeholder="Full Name"
        value={fullName}
        onChange={(e) => setFullName(e.target.value)}
        className="p-4 rounded-xl border"
      />

      <input
        placeholder="Phone Number"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        className="p-4 rounded-xl border"
      />

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="p-4 rounded-xl border md:col-span-2"
      />

      <textarea
        placeholder="Shipping Address"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
        className="p-4 rounded-xl border md:col-span-2 min-h-[120px]"
      />

      <input
        placeholder="City"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        className="p-4 rounded-xl border"
      />

      <input
        placeholder="State"
        value={stateName}
        onChange={(e) => setStateName(e.target.value)}
        className="p-4 rounded-xl border"
      />

      <input
        placeholder="Pincode"
        value={pincode}
        onChange={(e) => setPincode(e.target.value)}
        className="p-4 rounded-xl border md:col-span-2"
      />
    </div>

    <h2 className="font-serif text-3xl font-bold text-[#2C2416] mt-10 mb-6">
      Payment Method
    </h2>

    <div className="space-y-4">

      <label className="flex items-center gap-3 p-4 border rounded-xl cursor-pointer">
        <input
          type="radio"
          checked={paymentMethod === "cod"}
          onChange={() => setPaymentMethod("cod")}
        />
        <span>Cash on Delivery (COD)</span>
      </label>

      <label className="flex items-center gap-3 p-4 border rounded-xl cursor-pointer">
        <input
          type="radio"
          checked={paymentMethod === "gpay"}
          onChange={() => setPaymentMethod("gpay")}
        />
        <span>Google Pay</span>
      </label>

      <label className="flex items-center gap-3 p-4 border rounded-xl cursor-pointer">
        <input
          type="radio"
          checked={paymentMethod === "phonepe"}
          onChange={() => setPaymentMethod("phonepe")}
        />
        <span>PhonePe</span>
      </label>

      <label className="flex items-center gap-3 p-4 border rounded-xl cursor-pointer">
        <input
          type="radio"
          checked={paymentMethod === "upi"}
          onChange={() => setPaymentMethod("upi")}
        />
        <span>UPI Payment</span>
      </label>

    </div>
  </div>

  <div className="bg-[#F5F0E8] rounded-3xl p-8 shadow-sm sticky top-24 h-fit">

    <h2 className="font-serif text-3xl font-bold text-[#2C2416] mb-6">
      Order Summary
    </h2>

    <img
      src={product.images?.[0]}
      alt={product.name}
      className="w-full h-56 object-cover rounded-2xl mb-5"
    />

    <h3 className="font-serif text-2xl font-bold mb-3">
      {product.name}
    </h3>

    <div className="space-y-3">

      <div className="flex justify-between">
        <span>Price</span>
        <span>{formatPrice(product.price)}</span>
      </div>

      <div className="flex justify-between">
        <span>Quantity</span>
        <span>{quantity}</span>
      </div>

      <div className="flex justify-between">
        <span>Shipping</span>
        <span>Free</span>
      </div>

      <div className="border-t pt-4 flex justify-between text-xl font-bold">
        <span>Total</span>
        <span>{formatPrice(total)}</span>
      </div>

    </div>

    <button
  onClick={addProductToCart}
  disabled={addToCart.isPending}
  className="w-full mt-8 bg-primary text-white py-4 rounded-xl font-semibold hover:opacity-90 flex items-center justify-center gap-2"
>
  <ShoppingCart size={18} />

  {addToCart.isPending
    ? "Adding..."
    : "Add To Cart"}
</button>

    <button
     onClick={placeOrder}
      className="w-full mt-3 border border-primary text-primary py-4 rounded-xl font-semibold"
    >
      Place Order
    </button>

  </div>

</div>
      </div>
    </div>
  );
}