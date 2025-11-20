export type User = {
    id?: string;
    email: string,
    firstname?: string,
    lastname?: string,
    phone?: string,
    address?: string,
    city?: string,
    postcode?: string,
    country?: string
}

export type Product = {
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
}

export type CartItemType = {
    id: string;
    qty: number;
    user_id: string;
    product_id: string;
    product: {
        id: string;
        name: string;
        scientific_name: string;
        description: string;
        price: string;
        picture: string;
        species: string;
        slug: string;
        planting_country: string
        stock: number;
    };
};

export type OrderItem = {
  product: Product;
  id: string;
  order_id: string;
  product_id: string;
  qty: number;
  price: string;
  created_at: string;
  updated_at: string;
};

export type Order = {
  id?: string;
  user_id?: string;
  firstname?: string;
  lastname?: string;
  address?: string;
  city?: string;
  country?: string;
  phone?: string;
  postcode?: string;
  order_number?: string;
  order_date: string;
  payment_method?: string;
  status?: string;
  total?: string;
  total_vat?: string;
  vat?: string;
  created_at?: string;
  updated_at?: string;
  order_items?: OrderItem[];
};

export type FormData = {
  nom: string;
  prenom: string;
  email: string;
  telephone: string;
  adresse: string;
  ville: string;
  codePostal: string;
}
