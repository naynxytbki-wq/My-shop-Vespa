export interface VespaModel {
  id: string;
  name: string;
  series: '125' | '150' | '180' | '300';
  cc: number;
  price: number;
  originalPrice?: number;
  image: string;
  badge?: string;
  tagline: string;
  description: string;
  colorName: string;
  colorHex: string;
  availableColors: { name: string; hex: string; image?: string }[];
  inStock: boolean;
  isSpecialOffer?: boolean;
  specs: {
    engine: string;
    power: string;
    torque: string;
    fuelCapacity: string;
    transmission: string;
    brakes: string;
    topSpeed?: string;
    weight?: string;
  };
}

export interface CartItem {
  model: VespaModel;
  selectedColor: string;
  quantity: number;
}

export interface FilterState {
  priceRanges: string[]; // 'under-5k', '5k-7k', '7k-10k', 'over-10k'
  engineSize: number | null; // 125, 150, 180, 300
  searchQuery: string;
  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'name';
}

export interface TestRideBooking {
  modelId: string;
  modelName: string;
  fullName: string;
  email: string;
  phone: string;
  showroom: string;
  date: string;
  timeSlot: string;
}
