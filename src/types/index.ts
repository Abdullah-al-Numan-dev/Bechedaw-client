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