export interface ProductItem {
  id: string;
  name: string;
  scientific_name: string;
  description: string;
  price: number;
  picture: string;
  species: string;
  slug: string;
  planting_country: string;
  stock: number;
  created_at: string;
  updated_at: string;
}

export interface UserItem {
  id: string;
  email: string;
  role: string;
  firstname: string;
  lastname: string;
  phone: string;
  address: string;
  city: string;
  postcode: string;
  country: string;
  last_connection: string;
  created_at: string;
  updated_at: string;
}

export interface GetProductsResponse {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  sort: string;
  order: string;
  products: ProductItem[];
}

export interface GetUsersResponse {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  sort: string;
  order: string;
  users: UserItem[];
}
