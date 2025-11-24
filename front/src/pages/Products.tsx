import { ProductCard } from "../components/ProductCard";
import type { Product } from "../@types/index";
import { useEffect, useState } from "react";
import { motion, useAnimation } from "framer-motion";
import Loader from "../utils/Loader";

interface TypewriterTextProps {
  text: string;
  className: string;
  delay?: number;
  duration?: number;
}

const TypewriterText = ({
  text,
  className,
  delay = 0,
  duration = 2,
}: TypewriterTextProps) => {
  const controls = useAnimation();

  useEffect(() => {
    const animateText = async () => {
      await new Promise((resolve) => setTimeout(resolve, delay * 1000));
      await controls.start({
        width: "100%",
        transition: { duration, ease: "easeInOut" },
      });
    };

    animateText();
  }, [controls, delay, duration]);

  return (
    <div className="relative inline-block">
      <span className={`${className} invisible whitespace-nowrap`}>{text}</span>
      <motion.div
        className={`absolute top-0 left-0 overflow-hidden whitespace-nowrap ${className}`}
        initial={{ width: "0%" }}
        animate={controls}
      >
        {text}
      </motion.div>
    </div>
  );
};

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL

export default function AllProducts() {

  const url = `${API_BASE_URL}/api/v1/products`;

  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const [page, setPage] = useState<number>(1);
  const [limit, setLimit] = useState<number>(12);
  const [sort, setSort] = useState<string>("");
  const [order, setOrder] = useState<string>("asc");
  const [totalPages, setTotalPages] = useState<number>(1);
  const [search, setSearch] = useState<string>("");

  async function fetchProducts() {
    try {
      setIsLoading(true);
      const response = await fetch(
        `${url}?page=${page}&limit=${limit}&sort=${sort}&order=${order}`
      );

      if (!response.ok) {
        throw new Error(
          `Erreur lors de la récupération des produits : ${response.status}`
        );
      }

      const result = await response.json();

      setProducts(result.products);
      setTotalPages(result.totalPages);
    } catch (error) {
      console.error("Erreur lors de la récupération des produits :", error);
    } finally {
      setTimeout(() => {
        setIsLoading(false);
      }, 800);
    }
  }

  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setSort(event.target.value);
  };

  const handleChangeLimit = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setLimit(parseInt(event.target.value));
  };

  const handleClick = () => {
    if (order === "asc") {
      setOrder("desc");
    } else {
      setOrder("asc");
    }
  };

  const handleSearch = () => {
    const filter = search.toLowerCase().trim();

    const filteredProducts = products.filter(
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

    if (search === "") {
      fetchProducts();
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      handleSearch();
    }
  };

  const goToFirstPage = () => setPage(1);
  const goToPreviousPage = () => setPage((prev) => Math.max(prev - 1, 1));
  const goToNextPage = () => setPage((prev) => Math.min(prev + 1, totalPages));
  const goToLastPage = () => setPage(totalPages);

  useEffect(() => {
    setPage(1);
  }, [limit, sort, order]);

  useEffect(() => {
    fetchProducts();
  }, [sort, order, page, limit]);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <motion.section
        className="h-[50vh] relative flex items-center justify-center overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        {/* Image de fond */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1715614412216-244d0dfc4bde?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2076')",
          }}
        ></div>

        {/* Overlay vert */}
        <div className="absolute inset-0 bg-green-950/30"></div>

        {/* Contenu */}
        <div className="relative z-10 text-center text-white px-4 max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight flex justify-center items-center space-x-4 drop-shadow-text">
            <TypewriterText
              text="Nos Arbres"
              className="text-white bg-clip-text"
              delay={0}
              duration={1}
            />
          </h1>
        </div>
      </motion.section>

      {/* Filter and Pagination */}
      <div className="flex flex-col gap-2 sm:gap-0 justify-between sm:flex-row sm:items-start p-10">
        <p className="font-semibold">
          Page {page} sur {totalPages}
        </p>
        <div className="flex flex-col gap-2 items-end w-full sm:w-[60%] lg:w-[40%]">
          <div className="flex flex-row gap-2 items-center w-full sm:w-2/3">
            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Rechercher"
              className="bg-[#fff] w-full sm:w-full border px-2 py-1 rounded"
            />

            <button
              onClick={handleSearch}
              className="h-9 flex items-center bg-[#a3c4bc] p-2 cursor-pointer rounded hover:bg-[#91b3a3] transition-colors duration-300"
            >
              <img
                src="/IMG/loupe.png"
                alt="logo rechercher"
                className="size-5"
              />
            </button>
          </div>
          <div className="flex flex-row gap-2 items-center justify-end">
            <select
              className="hover:bg-[#91b3a3] outline-1 py-2 rounded-md transition-colors duration-300 text-sm sm:text-md text-center"
              value={sort}
              onChange={handleChange}
            >
              <option value="">Filtre</option>
              <option value="name">Nom</option>
              <option value="species">Espèce</option>
              <option value="planting_country">Pays</option>
              <option value="price">Prix</option>
            </select>

            <button
              onClick={handleClick}
              className="p-1 border rounded-md hover:bg-[#91b3a3] transition-colors duration-300"
            >
              {order === "asc" ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                  className="w-6 h-6"
                  viewBox="0 0 16 16"
                >
                  <path d="M3.5 3.5a.5.5 0 0 0-1 0v8.793l-1.146-1.147a.5.5 0 0 0-.708.708l2 1.999.007.007a.497.497 0 0 0 .7-.006l2-2a.5.5 0 0 0-.707-.708L3.5 12.293zm4 .5a.5.5 0 0 1 0-1h1a.5.5 0 0 1 0 1zm0 3a.5.5 0 0 1 0-1h3a.5.5 0 0 1 0 1zm0 3a.5.5 0 0 1 0-1h5a.5.5 0 0 1 0 1zM7 12.5a.5.5 0 0 0 .5.5h7a.5.5 0 0 0 0-1h-7a.5.5 0 0 0-.5.5" />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                  className="w-6 h-6"
                  viewBox="0 0 16 16"
                >
                  <path d="M3.5 2.5a.5.5 0 0 0-1 0v8.793l-1.146-1.147a.5.5 0 0 0-.708.708l2 1.999.007.007a.497.497 0 0 0 .7-.006l2-2a.5.5 0 0 0-.707-.708L3.5 11.293zm3.5 1a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5M7.5 6a.5.5 0 0 0 0 1h5a.5.5 0 0 0 0-1zm0 3a.5.5 0 0 0 0 1h3a.5.5 0 0 0 0-1zm0 3a.5.5 0 0 0 0 1h1a.5.5 0 0 0 0-1z" />
                </svg>
              )}
            </button>

            <select
              className="h-8 w-[40.7px] text-center hover:bg-[#91b3a3] outline-1 rounded-md transition-colors text-sm sm:text-md duration-300"
              value={limit}
              onChange={handleChangeLimit}
            >
              <option value="12">12</option>
              <option value="24">24</option>
              <option value="48">48</option>
            </select>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5 gap-x-4 gap-y-8 justify-center p-10">
        {
          !isLoading && products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        }
      </div>
      <div className="w-full flex items-center justify-center">
        {
          isLoading && <Loader />
        }
      </div>

      {/* Pagination */}
      <div className="flex justify-center items-center p-10 gap-2">
        <button
          onClick={goToFirstPage}
          className="hover:scale-110 transition-transform"
        >
          <img
            src="/IMG/fleche-page++.png"
            alt="Première page"
            className="size-4 rotate-180"
          />
        </button>
        <button
          onClick={goToPreviousPage}
          className="hover:scale-110 transition-transform"
        >
          <img
            src="/IMG/fleche-page+1.png"
            alt="Page précédente"
            className="size-5 rotate-180"
          />
        </button>
        <p className="font-semibold px-4">{page}</p>
        <button
          onClick={goToNextPage}
          className="hover:scale-110 transition-transform"
        >
          <img
            src="/IMG/fleche-page+1.png"
            alt="Page suivante"
            className="size-5"
          />
        </button>
        <button
          onClick={goToLastPage}
          className="hover:scale-110 transition-transform"
        >
          <img
            src="/IMG/fleche-page++.png"
            alt="Dernière page"
            className="size-4"
          />
        </button>
      </div>
    </div>
  );
}
