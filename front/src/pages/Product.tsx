import { useEffect, useRef, useState } from 'react';
import type { Product } from "../@types";
import { useNavigate, useParams } from 'react-router';
import { useAuth } from '../Context/AuthContext.tsx';
import { ProductCard } from "../components/ProductCard";
import { useCart } from '../Context/CartContext.tsx';
import { FaArrowRightLong } from "react-icons/fa6";
import { AnimatePresence, motion } from 'framer-motion';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL

export default function ProductDescription() {

  /*Get product*/

  const { slug } = useParams();
  const [product, setProduct] = useState<Product>();
  const url = `${API_BASE_URL}/api/v1/products`;
  const { setCart, cart } = useCart();
  const [isProductAdd, setIsProductAdd] = useState(false);
  const naviguate = useNavigate();

  async function fetchProduct() {
    try {
      const response = await fetch(`${url}/${slug}`);
      if (!response.ok) {
        throw new Error(`Erreur lors de la récupération du produit : ${response.status}`);
      }
      const result = await response.json();
      setProduct(result);
    } catch (error) {
      console.error("Erreur lors de la récupération des produits :", error);
    }
  }

  useEffect(() => {
    fetchProduct();
  }, [slug]);


  /*Add to cart*/

  const { user, token } = useAuth();
  const [message, setMessage] = useState("");

  async function addToCart() {
    if (!user || !token) {
      setMessage("Connectez-vous pour ajouter un produit au panier");
      return;
    }

    try {
      if (!product) throw Error('Product doesn\'t exist');

      const response = await fetch(`${API_BASE_URL}/api/v1/cart/${product.id}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        }
      });

      if (!response.ok) {
        throw new Error(`Erreur ${response.status}`);
      }

      const data = await response.json();

      const productToAdd = data.itemToCart;

      const isProductInCart = cart.find((item) => {
        if (item.product.id === productToAdd.id) {
          return true
        } else return false
      })

      if (isProductInCart) {
        return
      }
      setIsProductAdd(true);
      setCart((prev) => [...prev, productToAdd])
    } catch (error) {
      setMessage("❌ Ce produit est déja dans le panier");
    }
  }

  useEffect(() => {
    setTimeout(() => {
      setIsProductAdd(false)
    }, 6000);
  }, [])

  // Produits similaires

  const carouselRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    carouselRef.current?.scrollBy({ left: -carouselRef.current.offsetWidth, behavior: "smooth" });
  };

  const scrollRight = () => {
    carouselRef.current?.scrollBy({ left: carouselRef.current.offsetWidth, behavior: "smooth" });
  };

  const [sameCountries, setSameCountries] = useState<Product[]>([]);

  async function fetchSimilarProducts(orderPlanting: string) {
    try {
      if (!product) throw new Error('Product doesn\'t exit');

      const response = await fetch(`${API_BASE_URL}/api/v1/products?sort=${orderPlanting}&limit=40`);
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
    fetchSimilarProducts(product.planting_country);
  }, [product]);



  if (!product) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="font-medium text-lg">Chargement...</p>
      </div>
    );
  }

  return (

    <div>

      <div className="grid grid-cols-1 md:grid-cols-2 justify-items-center p-5 gap-3 mt-20">

        <AnimatePresence>
          {isProductAdd &&
            <motion.div
              initial={{ opacity: 0, y: -100 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -100 }}
              transition={{ duration: 1 }} className="absolute top-0 left-0 z-50 w-full h-15 py-4 text-center bg-(--green-dark) text-white text-lg">
              <div onClick={() => naviguate("/cart")} className='flex items-center justify-center gap-2 w-full hover:underline cursor-pointer'>
                <span>Votre produit a été ajouté avec succès ✅. Voir mon panier </span>
                <FaArrowRightLong className='cursor-pointer hover:-translate-y-0.5 transition-all' />
              </div>
            </motion.div>
          }
        </AnimatePresence>

        <img
          src={`${API_BASE_URL}${product.picture.startsWith('/') ? '' : '/'}${product.picture}`}
          alt={product.name}
          className="w-full md:w-6/12 max-h-96 rounded-md object-contain"
        />

        <section className="w-full bg-[#e8ddd0] rounded-xl p-8 gap-3 flex flex-col justify-start">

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

          <div className='flex flex-col lg:flex-row md:justify-between md:items-center flex-wrap mt-5'>
            <div className="flex justify-center md:justify-between bg-gray-50 px-4 py-2 rounded-xl gap-5 w-full lg:w-1/2">

              <div className="flex flex-col gap-2">
                <p>Prix : </p>
              </div>

              <div className="flex flex-col gap-2 items-center">
                <span className='font-bold text-lg'>{product.price}€</span>
              </div>

            </div>

            <button onClick={addToCart} className="bg-green-800 text-white px-4 py-2 rounded-xl hover:bg-green-900 hover:scale-105 flex justify-center gap-2 items-center mt-2 xl:mt-0">
              <span>
                <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="w-6 h-6 font-semibold" viewBox="0 0 16 16">
                  <path d="M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4" />
                </svg>
              </span>
              <span className=''>Ajouter au panier</span>
            </button>
            <span className="w-full text-orange-400">{message}</span>
          </div>


        </section>
      </div>

      <div className="mb-10 mt-5">
        <h2 className="text-3xl font-semibold pl-10">Description</h2>
        <p className="bg-[#e8ddd0] p-10 mt-5">{product.description}</p>
      </div>



      {
        sameCountries.length > 0 && (
          <div className='lg:max-w-2/3 mx-auto flex flex-col gap-4 items-center mb-10'>
            <h3 className="text-3xl font-semibold text-center m-10">
              Produits similaires
            </h3>
            <div className='relative w-full overflow-hidden'>
              {/* Flèche gauche */}
              {sameCountries.length > (window.innerWidth >= 1024 ? 3 : 1) && (
                <a
                  className="btn btn-circle absolute inset-y-1/2 left-0 lg:-translate-y-1/2 z-20"
                  onClick={scrollLeft}
                >
                  ❮
                </a>
              )}
              <div ref={carouselRef} className="flex w-full overflow-x-scroll scroll-smooth no-scrollbar gap-4">
                {sameCountries.map((sameCountry) => (
                  <div key={sameCountry.id} className="shrink-0 w-full lg:w-1/3">

                    <ProductCard product={sameCountry} />

                  </div>
                ))}
              </div>
              {/* Flèche droite */}
              {sameCountries.length > (window.innerWidth >= 1024 ? 3 : 1) && (
                <a
                  className="btn btn-circle absolute inset-y-1/2 right-0 lg:-translate-y-1/2 z-20"
                  onClick={scrollRight}
                >
                  ❯
                </a>
              )}
            </div>
          </div>

        )
      }

    </div >
  )
}

