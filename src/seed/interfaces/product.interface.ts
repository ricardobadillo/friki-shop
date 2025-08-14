interface User {
  email: string;
  fullName: string;
  password: string;
  roles: Array<string>;
}

export interface Product {
  images: string[];
  id: string;
  title: string;
  price: number;
  description: string;
  slug: string;
  stock: number;
  sizes: Array<string>;
  gender: string;
  tags: Array<string>;
  user: User;
}
