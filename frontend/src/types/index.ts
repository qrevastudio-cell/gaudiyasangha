export interface Branch {
  id: string;
  number: number;
  name: string;
  slug: string;
  region: "East India" | "North India" | "Pending Verification";
  city: string;
  state: string;
  address: string;
  phone: string | null;
  email: string | null;
  timings: string | null;
  description: string;
  isActive: boolean;
  isVerified: boolean;
}

export interface SacredCentre {
  id: string;
  order: string;
  name: string;
  slug: string;
  location: string;
  description: string;
  address: string;
  phone: string | null;
  timings: string | null;
  imageKey: string;
  isActive: boolean;
  isVerified: boolean;
}

export interface Festival {
  id: string;
  name: string;
  slug: string;
  subtitle: string;
  description: string;
  eventDate: string | null;
  imageKey: string;
  isPublished: boolean;
}

export interface ContactEnquiryPayload {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

export interface DonationOrderPayload {
  donorName: string;
  donorEmail: string;
  amountPaise: number;
  category: string;
}
