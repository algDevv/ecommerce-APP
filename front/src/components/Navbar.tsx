import { useState } from "react";
import { Link, useLocation } from "react-router";
import { useAuth } from "../Context/AuthContext";
import { FiShoppingCart } from "react-icons/fi";
import { FaUserCircle } from "react-icons/fa";
import { useNavigate } from "react-router";

const Navbar = () => {
<<<<<<< HEAD
=======

  const naviguate = useNavigate();

>>>>>>> 542be22 (feat(cart&checkout) - Ajout des types et des Composants pour la partie cart et debut du design de la page panier)
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const { isUserConnected, setUser, setIsUserConnected, setToken } = useAuth();

  const handleLogout = () => {
    setIsUserConnected(false);
    setUser(null);
    setToken("");
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("isUserConnected");
    naviguate("/");
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      <nav>
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="w-8 h-8 bg-gradient-to-br from-green-700 to-green-950 rounded-lg flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300">
                <span className="text-white font-bold text-lg">G</span>
              </div>
              <span className="text-xl font-bold text-white group-hover:text-green-700 transition-colors">
                GreenRoots
              </span>
            </Link>

            {/* Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <Link
                to="/"
                className={`text-sm font-medium transition-colors relative group ${
                  isActive("/")
                    ? "text-green-700"
                    : "text-white hover:text-green-700"
                }`}
                style={{ textShadow: "0 2px 8px rgba(0, 0, 0, 0.5)" }}
              >
                Accueil
                <span
                  className={`absolute -bottom-1 left-0 right-0 h-0.5 bg-green-700 transition-transform duration-200 origin-left ${
                    isActive("/")
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}
                ></span>
              </Link>

              <Link
                to="/products"
                className={`text-sm font-medium transition-colors relative group ${
                  isActive("/products")
                    ? "text-green-700"
                    : "text-white hover:text-green-700"
                }`}
                style={{ textShadow: "0 2px 8px rgba(0, 0, 0, 0.5)" }}
              >
                Nos Arbres
                <span
                  className={`absolute -bottom-1 left-0 right-0 h-0.5 bg-green-700 transition-transform duration-200 origin-left ${
                    isActive("/products")
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}
                ></span>
              </Link>

              <Link
                to="/contact"
                className={`text-sm font-medium transition-colors relative group ${
                  isActive("/contact")
                    ? "text-green-700"
                    : "text-white hover:text-green-700"
                }`}
                style={{ textShadow: "0 2px 8px rgba(0, 0, 0, 0.5)" }}
              >
                Contact
                <span
                  className={`absolute -bottom-1 left-0 right-0 h-0.5 bg-green-700 transition-transform duration-200 origin-left ${
                    isActive("/contact")
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}
                ></span>
              </Link>
            </div>
            {/* Bouton avec condition - caché sur mobile */}
            <div className="hidden md:block">
              {isUserConnected ? (
                <div className="flex justify-center gap-5 items-center p-5">
                  <button
                    onClick={handleLogout}
                    className="min-w-[140px] px-6 py-2 bg-gradient-to-br from-green-700 to-green-950 text-white cursor-pointer text-sm font-medium rounded-lg hover:bg-green-800 hover:scale-105 transition-all duration-200"
                  >
                    Déconnexion
                  </button>
                  <div className="relative hover:-translate-y-0.5 transition-all duration-150">
                    <Link to={"/cart"}>
                      <FiShoppingCart className="w-6 h-6 cursor-pointer" />
                    </Link>
                    <span className="absolute -top-2 -right-2 bg-amber-900 rounded-full w-4 h-4 flex items-center justify-center text-xs text-white ">
                      3
                    </span>
                  </div>
                  <Link to={"/profil"}>
                    <FaUserCircle className="w-6 h-6 cursor-pointer hover:-translate-y-0.5 transition-all duration-150" />
                  </Link>
                </div>
              ) : (
                <Link to={"/auth/login"}>
                  <button className="min-w-[140px] px-6 py-2 bg-gradient-to-br from-green-700 to-green-950 text-white text-sm cursor-pointer font-medium rounded-lg hover:bg-green-800 hover:scale-105 transition-all duration-200">
                    Connexion
                  </button>
                </Link>
              )}
            </div>
            {/* Bouton hamburger mobile */}
            <div className="flex gap-4 justify-center items-center md:hidden">
              <div className="flex gap-3 flex-row justify-center items-center">
                <button
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="md:hidden rounded-lg hover:bg-gray-100 cursor-pointer transition-colors"
                  aria-label={isMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
                >
                  <svg
                    className="w-7 h-7 text-gray-700"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    {isMenuOpen ? (
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    ) : (
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 6h16M4 12h16M4 18h16"
                      />
                    )}
                  </svg>
                </button>
                {isUserConnected && (
                  <div className="relative hover:-translate-y-0.5 transition-all duration-150">
                    <Link to={"/cart"}>
                      <FiShoppingCart className="w-6 h-6 cursor-pointer" />
                    </Link>
                    <span className="absolute -top-2 -right-2 bg-amber-900 rounded-full w-4 h-4 flex items-center justify-center text-[0.6rem] text-white ">
                      3
                    </span>
                  </div>
                )}
                <Link to={"/profil"}>
                  <FaUserCircle className="w-6 h-6 cursor-pointer hover:-translate-y-0.5 transition-all duration-150" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </nav>
      {/* Menu Mobile */}
      {isMenuOpen && (
        <>
          {/* Fond noir semi-transparent */}
          <div
            className="fixed inset-0 bg-black/10 z-40 md:hidden"
            onClick={() => setIsMenuOpen(false)}
          />

          {/* Sidebar qui glisse depuis la droite */}
          <div className="fixed top-16 right-0 bottom-0 w-64 bg-white shadow-xl z-50 md:hidden">
            <div className="flex flex-col p-6 space-y-6">
              {/* Navigation Links */}
              <div className="space-y-1">
                <Link
                  to="/"
                  onClick={() => setIsMenuOpen(false)}
                  className={`block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    isActive("/")
                      ? "bg-green-50 text-green-700"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  Accueil
                </Link>
                <Link
                  to="/products"
                  onClick={() => setIsMenuOpen(false)}
                  className={`block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    isActive("/products")
                      ? "bg-green-50 text-green-700"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  Produits
                </Link>
                <Link
                  to="/contact"
                  onClick={() => setIsMenuOpen(false)}
                  className={`block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    isActive("/contact")
                      ? "bg-green-50 text-green-700"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  Contact
                </Link>
              </div>

              {/* Divider */}
              <div className="border-t border-gray-200" />

              {/* Bouton Mobile */}
              {isUserConnected ? (
                <Link to={"/"}>
                  <button
                    onClick={() => {
                      handleLogout();
                      setIsMenuOpen(false);
                    }}
                    className="w-full px-6 py-2 bg-gradient-to-br from-green-700 to-green-950 text-white text-sm cursor-pointer font-medium rounded-lg hover:bg-green-800 transition-colors"
                  >
                    Déconnexion
                  </button>
                </Link>
              ) : (
                <Link to={"/auth/login"}>
                  <button
                    onClick={() => {
                      setIsMenuOpen(false);
                    }}
                    className="w-full px-6 py-2 bg-gradient-to-br from-green-700 to-green-950 text-white text-sm font-medium cursor-pointer rounded-lg hover:bg-green-800 transition-colors"
                  >
                    Connexion
                  </button>
                </Link>
              )}
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default Navbar;
