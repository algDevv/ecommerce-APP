import type {Product} from '../@types/index';
import {Link} from 'react-router';
import ProductDescription from '../pages/Products.tsx';

type ProductCardProps = {
  product: Product;
};

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL

export function ProductCard({ product }: ProductCardProps) {
  return (
      <article className="flex flex-col w-full bg-[#e8ddd0] rounded-2xl hover:scale-105 transition-transform duration-300 overflow-hidden grow shadow-lg">
        <img
          src={`${API_BASE_URL}${product.picture.startsWith('/') ? '' : '/'}${product.picture}`}
          alt={product.name}
          className="w-full object-cover object-[45%_center] aspect-square"
        />
        <div className='flex flex-col justify-between h-full gap-4 px-4 py-2'>
          <div className='flex justify-between items-center'>
            <h2 className='text-2xl font-bold'>{product.name}</h2>
            <span className='text-xl font-medium'>{product.price}€</span>
          </div>
          <div className='flex flex-col'>
            <p className='pl-2 pb-1'><span className='font-semibold'>Nom latin :</span> {product.scientific_name}</p>
            <p className='pl-2 pb-1'><span className='font-semibold'>Espèce :</span> {product.species}</p>
            <p className='pl-2 pb-1'><span className='font-semibold'>Pays :</span> {product.planting_country}</p>
          </div>
          <Link onClick={ProductDescription} className='self-end hover:scale-110 transition-transform duration-300 mb-2 rounded-lg px-4 py-1 font-semibold bg-green-800 text-white' to={`/products/${product.slug}`}>Détails</Link>
        </div>

      </article>
    );
};
