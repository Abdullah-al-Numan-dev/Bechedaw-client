export interface Category {
  _id: string;
  name: string;
  description: string;
  image: string;
}

export interface Listing {
  _id: string;
  title: string;
  description: string;
  images: string[];
  price: number;
  categoryId: { _id: string; name: string };
  condition: "new" | "like-new" | "used" | "refurbished";
  location: string;
}

export interface Review {
  _id: string;
  rating: number;
  comment: string;
  reviewerId: { name: string } | null;
  listingId: { title: string } | null;
}

export interface Order {
  _id: string;
  listingTitle: string;
  amount: number;
  status: "pending" | "confirmed" | "shipped" | "delivered" | "cancelled" | "refunded";
  paymentStatus: "unpaid" | "paid" | "failed" | "refunded";
  createdAt: string;
  buyerId: { _id: string; name: string; email?: string };
  sellerId: { _id: string; name: string; businessName?: string; phone?: string };
  shippingAddress: { name: string; phone: string; address: string; city: string };
  timeline: { status: string; at: string }[];
}