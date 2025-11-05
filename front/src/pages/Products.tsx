import React from 'react'
import HeaderMain from '../components/HeaderMain'

const Products = () => {
  return (
  
  <main>
    <HeaderMain/>
    <img
      src="/IMG/Background Forest.jpg"
      alt="Forest"
      className="w-full h-[25rem] object-cover"/>

    {/* Filter and Pagination */}
    <div className='flex justify-between p-[2rem] items-center'>
      <p>Page 1 sur 10</p>
      <div>
        FILTER
      </div>
    </div>
    {/* End Filter and Pagination */}

    <div className="w-full flex flex-wrap gap-[2rem] justify-start p-[3rem]">

      {/* Product Card */}
      <article className="flex flex-col w-[16rem] h-[26rem] bg-[#e8ddd0] border rounded-[15px] hover:scale-105 transition-transform duration-300 overflow-hidden">
        <img
          src="/IMG/Arbre 1.jpg"
          alt="Erable"
          className="h-[260px] w-full object-cover object-[42%_center] "
        />
        <div className='flex justify-between items-center p-[10px]'>
          <h2>Erable</h2>
          <h3>25€</h3>
        </div>
        <p className='pl-[10px] p-[5px]'>Taille : 20 mètres</p>
        <p className='pl-[10px] p-[5px]'>Longévité : 100 ans</p>
        <p className='pl-[10px] p-[5px]'>Pays : Canada, France</p>
      </article>
      {/* End Product Card */}

      {/* Product Card */}
      <article className="flex flex-col w-[16rem] h-[26rem] bg-[#e8ddd0] border rounded-[15px] hover:scale-105 transition-transform duration-300 overflow-hidden">
        <img
          src="/IMG/Arbre 1.jpg"
          alt="Erable"
          className="h-[260px] w-full object-cover object-[42%_center] "
        />
        <div className='flex justify-between items-center p-[10px]'>
          <h2>Erable</h2>
          <h3>25€</h3>
        </div>
        <p className='pl-[10px] p-[5px]'>Taille : 20 mètres</p>
        <p className='pl-[10px] p-[5px]'>Longévité : 100 ans</p>
        <p className='pl-[10px] p-[5px]'>Pays : Canada, France</p>
      </article>
      {/* End Product Card */}
    </div>

  </main>
  )
}

export default Products