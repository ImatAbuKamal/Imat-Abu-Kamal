
export interface AboutData {
  title: string;
  description: string;
  imageUrl: string;
  skills: string;
}

export interface ContactData {
  phone: string | number;
  email: string;
  address: string;
  mapUrl: string;
}

export interface FooterData {
  copyright: string;
  facebook: string;
  twitter: string;
  instagram: string;
  linkedin: string;
  github: string;
}

export interface GalleryItem {
  title: string;
  imageUrl: string;
  learned: string | string[]; // Mendukung string semicolon-separated atau array
  results: string | string[]; // Mendukung string semicolon-separated atau array
}

export interface CarouselItem {
  imageUrl: string;
  title: string;
  description: string;
  link: string;
  order: string | number;
}

export interface PortfolioResponse {
  about: AboutData;
  contact: ContactData;
  footer: FooterData;
  gallery: GalleryItem[];
  carousel: CarouselItem[];
}

export interface RegistrationSubmitInput {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message?: string;
  amount: number;
  photo?: string; // base64
  originalFileName?: string;
}

export interface RegistrationSubmitOutput {
  success: boolean;
  message?: string;
  snap_token?: string;
  redirect_url?: string;
  order_id?: string;
}
