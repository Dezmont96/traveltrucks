export interface GalleryItem {
  original: string;
  thumb: string;
}

export interface Review {
  reviewer_name: string;
  reviewer_rating: number;
  comment: string;
}

export interface Camper {
  id: string;
  name: string;
  price: number;
  rating: number;
  location: string;
  description: string;
  gallery: GalleryItem[];
  reviews: Review[];
  transmission: "automatic" | "manual";
  engine: "petrol" | "diesel" | "hybrid";
  AC: boolean;
  bathroom: boolean;
  kitchen: boolean;
  TV: boolean;
  radio: boolean;
  refrigerator: boolean;
  microwave: boolean;
  gas: boolean;
  water: boolean;
  form: "panelTruck" | "fullyIntegrated" | "alcove";
  length: string;
  width: string;
  height: string;
  tank: string;
  consumption: string;
}

export interface FetchCampersParams {
  page?: number;
  limit?: number;
  location?: string;
  form?: "panelTruck" | "fullyIntegrated" | "alcove" | "";
  AC?: boolean;
  transmission?: "automatic" | "";
  kitchen?: boolean;
  TV?: boolean;
  bathroom?: boolean;
  sortBy?: "price" | "rating";
  order?: "asc" | "desc";
}

export interface FilterState {
  location: string;
  form: "panelTruck" | "fullyIntegrated" | "alcove" | "";
  equipment: string[];
}

export interface BookingData {
  name: string;
  email: string;
  bookingDate: string;
  comment?: string;
}

export interface IconProps {
  id: string;
  className?: string;
  width?: number;
  height?: number;
}