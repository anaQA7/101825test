export interface Property {
  id: string;
  title: string;
  type: 'entire-place' | 'private-room' | 'shared-room';
  location: {
    city: string;
    country: string;
    lat: number;
    lng: number;
  };
  price: number;
  rating: number;
  reviewCount: number;
  images: string[];
  amenities: string[];
  host: {
    name: string;
    avatar: string;
    superhost: boolean;
  };
  beds: number;
  bedrooms: number;
  bathrooms: number;
  maxGuests: number;
  description: string;
}

export interface FilterState {
  priceRange: [number, number];
  propertyTypes: string[];
  amenities: string[];
  dateRange?: {
    from: Date;
    to: Date;
  };
}
