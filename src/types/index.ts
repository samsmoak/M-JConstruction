export interface NavLink {
  label: string;
  href: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  icon: string;
  image: string;
}

export interface Project {
  id: string;
  title: string;
  category: "stucco" | "eifs" | "commercial" | "residential";
  image: string;
  description: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  text: string;
  date: string;
  isVerified: boolean;
}

export interface Stat {
  label: string;
  value: number;
  suffix: string;
  prefix?: string;
}
