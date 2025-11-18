// User interface
export interface User {
  id: string;
  name: string;
  email: string;
  address?: Address;
}

// Address interface
export interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface Review {
    author: string;
    comment: string;
    date: string;
}

export interface Product {
    id?: string;
    name: string;
    price: number;
    description?: string;
    image?: string;
    reviews: Review[];
    inStock: boolean;
}

// Billing interface
export interface BillingInfo {
    fullName: string;
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
    paymentMethod: string;
    cardNumber: string;
    expirationDate: string;
    cvv: string;
}