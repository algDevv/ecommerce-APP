import React from "react";
import { ProductCard } from "../components/ProductCard";

export default function Product() {

return (

<div>

  <div className="flex flex-wrap justify-center p-5 gap-3 mt-20">

    <img
      src="${product.picture}"
      alt="{product.name}"
      className="w-full md:w-6/12 bg-green-100 rounded-xl"
    />

    <section className="w-full md:w-5/12 bg-[#e8ddd0] rounded-xl p-8 gap-2 flex flex-col justify-start">

      <h1 className="text-3xl font-semibold mb-2">Chêne</h1>
      <p>Nom scientifique : </p>
      <p>Espèce : </p>
      <p>Pays : </p>

      <div className="flex justify-center bg-gray-50 mt-5 p-2 rounded-xl gap-5 mx-auto w-fit">
        
        <div className="flex flex-col gap-2">
          <p>Prix : </p>
          <p>Quantité : </p>
        </div>

        <div className="flex flex-col gap-2 items-center">
          <span>100€</span>
          <div className="flex gap-3 items-center">
            <button className="w-7 h-5 bg-gray-300 rounded-full hover:bg-gray-400 flex items-center justify-center text-xl font-bold">-</button>
            <span className="text-xl font-bold">1</span>
            <button className="w-7 h-5 bg-gray-300 rounded-full hover:bg-gray-400 flex items-center justify-center text-xl font-bold">+</button>
          </div>
        </div>
      </div>
      <button className="bg-green-800 text-white p-2 rounded-xl hover:bg-green-900 mx-auto w-fit">Ajouter au panier</button>
      
    </section>
  </div>

  <div className="mb-10 mt-5">
    <h2 className="text-3xl font-semibold pl-10">Description</h2>
    <p className="bg-[#e8ddd0] p-10 mt-5">
      Le chêne est un arbre majestueux appartenant au genre Quercus, connu pour sa robustesse et sa longévité. Il est largement répandu dans les régions tempérées de l'hémisphère nord et joue un rôle écologique crucial en fournissant un habitat pour de nombreuses espèces animales et végétales. Le bois de chêne est très prisé en menuiserie et en ébénisterie en raison de sa durabilité et de sa beauté naturelle.
    </p>
  </div>

  <h3 className="flex justify-center font-semibold text-3xl">Produits similaires</h3>
  <div className="flex flex-wrap justify-center p-5 gap-3 mt-5">
    {/*<ProductCard/>*/}
  </div>

</div>
  
  )
};
