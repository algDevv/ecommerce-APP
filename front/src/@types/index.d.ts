export type User = {
    email: string,
    firstname: string,
    lastname: string,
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