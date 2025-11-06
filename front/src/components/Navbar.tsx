import { useState } from "react";
import { Link, useNavigate } from "react-router";

const Navbar = () => {
  const navigate = useNavigate();
  const [isConnected, setIsConnected] = useState(true);

  const handleLoginClick = () => {
    navigate("/auth/login");
  };

  const handleLogout = () => {
    setIsConnected(false);
  };

  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            to="/"
            className="text-xl font-bold text-gray-900 hover:text-green-700 transition-colors"
          >
            GreenRoots
          </Link>

          {/* Navigation */}
          <div className="flex items-center space-x-8">
            <Link
              to="/"
              className="text-sm font-medium text-gray-600 hover:text-green-700 transition-colors"
            >
              Accueil
            </Link>
            <Link
              to="/products"
              className="text-sm font-medium text-gray-600 hover:text-green-700 transition-colors"
            >
              Produits
            </Link>
            <Link
              to="/contact"
              className="text-sm font-medium text-gray-600 hover:text-green-700 transition-colors"
            >
              Contact
            </Link>
          </div>

          {/* Bouton avec condition */}
          {isConnected ? (
            <button
              onClick={handleLogout}
              className="min-w-[140px] px-6 py-2 bg-green-700 text-white text-sm font-medium rounded-lg hover:bg-green-800 hover:scale-105 transition-all duration-200"
            >
              Déconnexion
            </button>
          ) : (
            <button
              onClick={handleLoginClick}
              className="min-w-[140px] px-6 py-2 bg-green-700 text-white text-sm font-medium rounded-lg hover:bg-green-800 hover:scale-105 transition-all duration-200"
            >
              Connexion
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
