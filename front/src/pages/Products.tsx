
import {ProductCard} from '../components/ProductCard'
import type {Product} from '../@types/index';
import { useEffect, useState } from 'react';


export default function AllProducts() {

  const url = "http://localhost:3000/api/v1/products";

  const [products, setProducts] = useState<Product[]>([]);

  async function fetchProducts() {
    try {
      const response = await fetch(url);
      if(!response.ok) {
        throw new Error(`Erreur lors de la récupération des produits : ${response.status}`);
      }
      const result = await response.json();
      setProducts(result.data);
      console.log(result);
    } catch (error) {
      console.error("Erreur lors de la récupération des produits :", error);
    }
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
  
  <div>

    <img
      src="/IMG/Background Forest.jpg"
      alt="Forest"
      className="w-full h-90 object-cover"
    />

    {/* Filter and Pagination */}
    <div className='flex justify-between items-center p-10'>
      <p className='font-semibold'>Page 1 sur 10</p>
      <div className='flex justify-around items-center bg-[#e8ddd0] rounded-xl flex items-center w-100% p-2'>
        <input placeholder='Rechercher'className='bg-[#fff] w-35 border'></input>
        <button className='h-7 flex items-center bg-[#a3c4bc] p-1 mr-1 rounded-r-xl hover:bg-[#91b3a3] transition-colors duration-300'><img src="/IMG/loupe.png" alt="logo rechercher" className='size-5'/></button>
        <button className='border rounded-lg p-1 m-1 hover:bg-[#91b3a3]'>Nom</button>
        <button className='border rounded-lg p-1 m-1 hover:bg-[#91b3a3]'>espèce</button>
        <button className='border rounded-lg p-1 m-1 hover:bg-[#91b3a3]'>Pays</button>
        <button className='border rounded-lg p-1 m-1 hover:bg-[#91b3a3]'>Prix</button>
      </div>
    </div>
    {/* End Filter and Pagination */}

    <div className="w-full flex flex-wrap gap-4 justify-start p-10">
      {/* Product Card */}
      {products.length > 0 ? (
        products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))
      ) : (
        <p>Aucun produit disponible.</p>
      )}
      {/* End Product Card */}
    </div>

    {/* Pagination */}
    <div className='flex justify-center items-center p-10'>
      <button><img src="/IMG/fleche-page++.png" alt="Première page" className='size-4 rotate-180 m-1 hover:scale-110'/></button>
      <button><img src="/IMG/fleche-page+1.png" alt="Page précédente" className='size-5 rotate-180 hover:scale-110'/></button>
      <p className='font-semibold p-2'>1</p>
      <button><img src="/IMG/fleche-page+1.png" alt="Page suivante" className='size-5 hover:scale-110'/></button>
      <button><img src="/IMG/fleche-page++.png" alt="Première page" className='size-4 m-1 hover:scale-110'/></button>
    </div>
    {/* End Pagination */}

  </div>
  )
}