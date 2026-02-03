export interface Project {
  title: string;
  description: string;
  year: string;
  image?: string;
  slug?: string;
  client?: string;
  role?: string;
  overview?: string;
  challenge?: string;
  solution?: string;
  results?: string[];
  technologies?: string[];
  images?: string[];
  website?: string;
}

export interface MenuItem {
  href: string;
  label: string;
}

export interface NavigationProps {
  className?: string;
}
