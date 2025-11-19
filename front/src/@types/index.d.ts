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

