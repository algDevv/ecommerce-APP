import type {Product} from '../@types/index';
import {Link} from 'react-router';

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="flex flex-col w-full h-100 bg-[#e8ddd0] border rounded-2xl hover:scale-105 transition-transform duration-300 overflow-hidden">
        <img
          src={product.picture}
          alt={product.name}
          className="h-4/6 w-full object-cover object-[45%_center]"
        />
        <div className='flex justify-between items-center p-2'>
          <h2 className='text-2xl font-bold'>{product.name}</h2>
          <span className='text-xl font-medium'>{product.price}€</span>
        </div>
        <p className='pl-2 pb-1'>Nom latin : {product.scientific_name}</p>
        <p className='pl-2 pb-1'>Espèce : {product.species}</p>
        <p className='pl-2 pb-1'>Pays : {product.planting_country}</p>
        <Link className='flex items-center justify-center hover:scale-110 transition-transform duration-300 border rounded-lg w-15 p-0.25 m-2 text-sm mt-auto ml-auto' to={`/products/${product.slug}`}>Détails</Link>
      </article>
    );
};