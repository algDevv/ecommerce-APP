import React from 'react'
import HeaderMain from '../components/HeaderMain'

const Products = () => {
  return (
  
  <main>

    <HeaderMain/>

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
      <article className="flex flex-col w-60 h-100 bg-[#e8ddd0] border rounded-2xl hover:scale-105 transition-transform duration-300 overflow-hidden">
        <img
          src="/IMG/Arbre 1.jpg"
          alt="Erable"
          className="h-4/6 w-full object-cover object-[45%_center]"
        />
        <div className='flex justify-between items-center p-2'>
          <h2 className='text-2xl font-bold'>Erable</h2>
          <span className='text-xl font-medium'>25€</span>
        </div>
        <p className='pl-2 pb-1'>Taille : 20 mètres</p>
        <p className='pl-2 pb-1'>Longévité : 100 ans</p>
        <p className='pl-2 pb-1'>Pays : Canada, France</p>
      </article>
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

  {/* <Footer/> */}
  </main>
  )
}

export default Products