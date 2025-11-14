import { useEffect, useState } from 'react';
import type { Product } from "../@types";
import { useParams } from 'react-router';
import { useAuth } from '../Context/AuthContext.tsx';
import { ProductCard } from "../components/ProductCard";

export default function ProductDescription() {

  /*Get product*/

  const {slug} = useParams();
  const [product, setProduct] = useState<Product>();
  const url = `http://localhost:3000/api/v1/products`;

  async function fetchProduct() {
    try {
      const response =  await fetch (`${url}/${slug}`);
      if(!response.ok) {
        throw new Error(`Erreur lors de la récupération du produit : ${response.status}`);
      }
      const result = await response.json();
      setProduct(result);
      } catch (error) {
      console.error("Erreur lors de la récupération des produits :", error);
    }
  }

  useEffect(()=> {
    fetchProduct();
  }, [slug]);


  /*Pricing*/

  const [quantity, setQuantity] = useState(1);

  function addQuantity () {
    if (quantity < product.stock) {
      const addOne = quantity + 1;
      setQuantity(addOne)
    }
  }

  function reduceQuantity () {
    if (quantity > 1) {
      const reduceOne = quantity - 1;
      setQuantity(reduceOne)
    }
  }

  useEffect(()=> {
    quantity;
  }, [addQuantity, reduceQuantity])


  /*Add to cart*/

  const {user, token} = useAuth();
  const [message, setMessage] = useState("");

  async function addToCart() {
  if (!user || !token) {
    setMessage("Connectez-vous pour ajouter un produit au panier");
    return;
  }

  try {
    const response = await fetch(`http://localhost:3000/api/v1/cart/${product.id}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`,
      },
      body: JSON.stringify({
        quantity,
      }),
    });

    if (!response.ok) {
      throw new Error(`Erreur ${response.status}`);
    }

    const result = await response.json();
    alert("✅ Produit ajouté au panier !");
    console.log("Réponse serveur :", result);
  } catch (error) {
    console.error("Erreur :", error);
    setMessage("❌ Erreur lors de l'ajout au panier");
  }
}

  // Produits similaires

  const [sameCountries, setSameCountries] = useState<Product[]>([]);

  async function fetchSimilarProducts() {
    try {
      const response = await fetch("http://localhost:3000/api/v1/products");
      if (!response.ok) throw new Error(`Erreur ${response.status}`);

      const result = await response.json();

      const similar = result.products.filter(
        (p: Product) =>
          p.planting_country?.trim().toLowerCase() === product.planting_country.trim().toLowerCase() &&
          p.id !== product.id
      );

      setSameCountries(similar);
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    if (!product) return;
    fetchSimilarProducts();
  }, [product]);


  // Carousel
  const [index, setIndex] = useState(0);

  // Mobile < 768px ? => 1 carte sinon 3 cartes
  const [itemsPerView, setItemsPerView] = useState(3);

  useEffect(() => {
    const updateItems = () => {
      setItemsPerView(window.innerWidth < 768 ? 1 : 3);
    };
    updateItems();
    window.addEventListener("resize", updateItems);
    return () => window.removeEventListener("resize", updateItems);
  }, []);

  const next = () => {
    if (index < sameCountries.length - itemsPerView) {
      setIndex(i => i + 1);
    }
  };

  const prev = () => {
    if (index > 0) {
      setIndex(i => i - 1);
    }
  };


  if (!product) {
    return (
    <div className="flex justify-center items-center h-screen">
      <p className="font-medium text-lg">Chargement...</p>
    </div>
    );
  }

return (

<div>

  <div className="flex flex-wrap justify-center p-5 gap-3 mt-20">

    <img
      src={product.picture}
      alt={product.name}
      className="w-full md:w-6/12 bg-green-100 rounded-xl"
    />

    <section className="w-full md:w-5/12 bg-[#e8ddd0] rounded-xl p-8 gap-3 flex flex-col justify-start">

      <h1 className="text-4xl font-semibold mb-2">{product.name}</h1>
      <p>
        <span className="font-medium text-lg">Nom scientifique : </span>
        <span>{product.scientific_name}</span>
      </p>
      <p>
        <span className="font-medium text-lg">Espèce : </span>
        <span>{product.species}</span>
      </p>
      <p>
        <span className="font-medium text-lg">Pays : </span>
        <span>{product.planting_country}</span>
      </p>

      <div className="flex justify-center bg-gray-50 mt-5 p-2 rounded-xl gap-5 mx-auto w-fit">
        
        <div className="flex flex-col gap-2">
          <p>Prix : </p>
          <p>Quantité : </p>
        </div>

        <div className="flex flex-col gap-2 items-center">
          <span>{product.price * quantity}€</span>
          <div className="flex gap-3 items-center">
            <button onClick={reduceQuantity} className="w-7 h-5 bg-gray-300 rounded-full hover:bg-gray-400 flex items-center justify-center text-xl font-bold">-</button>
            <span className="text-xl font-bold">{quantity}</span>
            <button onClick={addQuantity} className="w-7 h-5 bg-gray-300 rounded-full hover:bg-gray-400 flex items-center justify-center text-xl font-bold">+</button>
          </div>
        </div>

      </div>

      <button onClick={addToCart} className="bg-green-800 text-white p-2 rounded-xl hover:bg-green-900 hover:scale-105 mx-auto w-fit">
      Ajouter au panier</button>
      <span className="mx-auto text-orange-400">{message}</span>
      
    </section>
  </div>

  <div className="mb-10 mt-5">
    <h2 className="text-3xl font-semibold pl-10">Description</h2>
    <p className="bg-[#e8ddd0] p-10 mt-5">{product.description}</p>
  </div>

  <h3 className="text-3xl font-semibold text-center m-10">
  Produits similaires
  </h3>

  <div className="relative w-full md:w-2/3 mx-auto m-10 flex justify-center">

    <button
      onClick={prev}
      className="absolute left-0 top-1/2 -translate-y-1/2 z-10
                bg-white shadow rounded-full w-10 h-10 text-2xl
                flex items-center justify-center hover:scale-110"
    >
      -
    </button>

    {/* Fenêtre visible */}
    <div className="overflow-hidden w-full flex justify-center">

      {/* Track */}
      <div
        className="flex transition-transform duration-300"
        style={{
          width: `${(sameCountries.length * 100) / itemsPerView}%`,
          transform: `translateX(-${(index * 100) / itemsPerView}%)`,
        }}
      >
        {sameCountries.map((product) => (
          <div
            key={product.id}
            className="p-3 flex justify-center"
            style={{
              flex: `0 0 calc(100% / ${itemsPerView})`,
            }}
          >
            {/* Card container */}
            <div className={`
              ${itemsPerView === 1 ? "w-[75%] max-w-[300px]" : "w-[90%]"}
            `}>
              <ProductCard product={product} />
            </div>
          </div>
        ))}
      </div>
    </div>

    <button
      onClick={next}
      className="absolute right-0 top-1/2 -translate-y-1/2 z-10
                bg-white shadow rounded-full w-10 h-10 text-2xl
                flex items-center justify-center hover:scale-110"
    >
      +
    </button>
  </div>

</div>
  
)
};
