export interface CardProps {
  title: string;
  imageUrl: string;
  description: string;
}

export interface ButtonProps {
  label: string;
  onClick: () => void;
  className?: string;
}

export default interface PropertyProps {
  id?: number;
  name: string;
  address: {
    state: string;
    city: string;
    country: string;
  };
  rating: number;
  category: string[];
  price: number;
  offers: {
    bed: string;
    shower: string;
    occupants: string;
  };
  image: string;
  discount: string;
}

export interface PillProps {
  label: string;
  onClick?: () => void;
}
export interface BookingDetails {
  propertyName: string;
  price: number;
  bookingFee: number;
  totalNights: number;
  startDate: string;
}

export interface Property {
  id: number;
  title: string;
  description: string;
  price: number;
  location: string;
  imageUrl: string;
  bedrooms: number;
  bathrooms: number;
  guests: number;
}
