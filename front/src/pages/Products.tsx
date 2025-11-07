import {ProductCard} from '../components/ProductCard'
import type {Product} from '../@types/index';
import { useEffect, useState } from 'react';


export default function AllProducts() {

  const url = "http://localhost:3000/api/v1/products";

  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [products, setProducts] = useState<Product[]>([]);

  const [page, setPage] = useState<number>(1);
  const [limit, setLimit] = useState<number>(12);
  const [sort, setSort] = useState<string>("");
  const [order, setOrder] = useState<string>("asc");
  const [totalPages, setTotalPages] = useState<number>(1);
  const [search, setSearch] = useState<string>("");

  async function fetchProducts() {
    try {
      const response = await fetch(`${url}?page=${page}&limit=${limit}&sort=${sort}&order=${order}`);

      if(!response.ok) {
        throw new Error(`Erreur lors de la récupération des produits : ${response.status}`);
      }

      const result = await response.json();

      setAllProducts(result.products);
      setProducts(result.products);
      setTotalPages(result.totalPages);
    } catch (error) {
      console.error("Erreur lors de la récupération des produits :", error);
    }
  }

  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setSort(event.target.value)
  }

  const handleChangeLimit = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setLimit(parseInt(event.target.value));
  }

  const handleClick = () => {
    if (order === 'asc') {
      setOrder('desc');
    } else {
      setOrder('asc');
    }
  }

const handleSearch = () => {
  const filter = search.toLowerCase().trim();

  const filteredProducts = allProducts.filter(
    (product) =>
      (product.name || "").toLowerCase().includes(filter) ||
      (product.slug || "").toLowerCase().includes(filter) ||
      (product.scientific_name || "").toLowerCase().includes(filter) ||
      (product.species || "").toLowerCase().includes(filter) ||
      (product.planting_country || "").toLowerCase().includes(filter)
  );

  setProducts(filteredProducts);
  setPage(1);
  setTotalPages(Math.max(1, Math.ceil(filteredProducts.length / limit)));
};

const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
  if (event.key === 'Enter') {
    event.preventDefault();
    handleSearch();
  }
};

  const goToFirstPage = () => setPage(1);
  const goToPreviousPage = () => setPage(prev => Math.max(prev - 1, 1));
  const goToNextPage = () => setPage(prev => Math.min(prev + 1, totalPages));
  const goToLastPage = () => setPage(totalPages);

  useEffect(() => {
    setPage(1);
  }, [limit, sort, order]);

  useEffect(() => {
    fetchProducts();
  }, [sort, order, page, limit]);

  return (
  
  <div>

    <img
      src="/IMG/Background Forest.jpg"
      alt="Forest"
      className="w-full h-90 object-cover"
    />

    {/* Filter and Pagination */}
    <div className='flex justify-between items-center p-10'>
      <p className='font-semibold'>Page {page} sur {totalPages}</p>
      <div className='flex justify-around items-center bg-[#e8ddd0] rounded-xl flex items-center p-2'>

        <input type="text" value={search} onChange={(event) => setSearch(event.target.value)} onKeyDown={handleKeyDown} placeholder='Rechercher'className='bg-[#fff] w-35 border'/>

          <button onClick={handleSearch} className='h-7 flex items-center bg-[#a3c4bc] p-1 mr-1 rounded-r-xl hover:bg-[#91b3a3] transition-colors duration-300'>
            <img src="/IMG/loupe.png" alt="logo rechercher" className='size-5' />
          </button>
          <select
            defaultValue="Filtre"
            className="m-1 hover:bg-[#91b3a3] rounded-md transition-colors duration-300 text-center"
            value={sort} onChange={handleChange}>
            <option disabled={true} value={'Filtre'}>Filtre</option>
            <option value={'name'}>Nom</option>
            <option value={'species'}>Espèce</option>
            <option value={'planting_country'}>Pays</option>
            <option value= {'price'}>Prix</option>
          </select>
          <button onClick={handleClick} className="m-1 border rounded-md hover:bg-[#91b3a3]">
            {order === 'asc' ?
              <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="w-6 h-6" viewBox="0 0 16 16">
                <path d="M3.5 3.5a.5.5 0 0 0-1 0v8.793l-1.146-1.147a.5.5 0 0 0-.708.708l2 1.999.007.007a.497.497 0 0 0 .7-.006l2-2a.5.5 0 0 0-.707-.708L3.5 12.293zm4 .5a.5.5 0 0 1 0-1h1a.5.5 0 0 1 0 1zm0 3a.5.5 0 0 1 0-1h3a.5.5 0 0 1 0 1zm0 3a.5.5 0 0 1 0-1h5a.5.5 0 0 1 0 1zM7 12.5a.5.5 0 0 0 .5.5h7a.5.5 0 0 0 0-1h-7a.5.5 0 0 0-.5.5"/>
              </svg>
              :
              <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="w-6 h-6" viewBox="0 0 16 16">
                <path d="M3.5 2.5a.5.5 0 0 0-1 0v8.793l-1.146-1.147a.5.5 0 0 0-.708.708l2 1.999.007.007a.497.497 0 0 0 .7-.006l2-2a.5.5 0 0 0-.707-.708L3.5 11.293zm3.5 1a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5M7.5 6a.5.5 0 0 0 0 1h5a.5.5 0 0 0 0-1zm0 3a.5.5 0 0 0 0 1h3a.5.5 0 0 0 0-1zm0 3a.5.5 0 0 0 0 1h1a.5.5 0 0 0 0-1z"/>
              </svg>

            }
          </button>
           <select
            defaultValue="Limit"
            className="m-1 p-1 text-center hover:bg-[#91b3a3] rounded-md transition-colors duration-300"
            value={limit} onChange={handleChangeLimit}>
            <option disabled={true} value={'Filtre'}>Filtre</option>
            <option value={'12'}>12</option>
            <option value={'24'}>24</option>
            <option value={'48'}>48</option>
          </select>

      </div>
    </div>
    {/* End Filter and Pagination */}

    <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4 justify-center p-10">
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
        <button onClick={goToFirstPage}>
          <img src="/IMG/fleche-page++.png" alt="Première page" className='size-4 rotate-180 m-1 hover:scale-110' />
        </button>
        <button onClick={goToPreviousPage}>
          <img src="/IMG/fleche-page+1.png" alt="Page précédente" className='size-5 rotate-180 hover:scale-110' />
        </button>
      <p className='font-semibold p-2'>{page}</p>
        <button onClick={goToNextPage}>
          <img src="/IMG/fleche-page+1.png" alt="Page suivante" className='size-5 hover:scale-110' />
        </button>
        <button onClick={goToLastPage}>
          <img src="/IMG/fleche-page++.png" alt="Première page" className='size-4 m-1 hover:scale-110' />
        </button>
    </div>
    {/* End Pagination */}

  </div>
  )
}