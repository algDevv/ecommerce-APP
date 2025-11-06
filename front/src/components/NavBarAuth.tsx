import { Link, Outlet, useLocation } from "react-router";
import { useAuth } from "../Context/AuthContext";

const AuthLayout = () => {
  const location = useLocation();
  const isLogin = location.pathname === "/auth/login";

  const {isUserConnected} = useAuth();

  return (
    <div className="bg-gray-50">
      {/* Navbar Auth */}
      <nav className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-md mx-auto px-6 py-4">
          {/* Logo centré */}
          <div className="flex justify-center mb-6">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-green-700 to-green-900 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">G</span>
              </div>
              <span className="text-xl font-bold text-gray-900">
                GreenRoots
              </span>
            </Link>
          </div>

          
          <div className="flex justify-center space-x-4">
            <Link
              to="/auth/login"
              className={`px-6 py-2 font-medium rounded-lg transition-colors ${
                !isUserConnected
                  ? "bg-gradient-to-br from-green-700 to-green-900 text-white"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              Connexion
            </Link>
            <Link
              to="/auth/register"
              className={`px-6 py-2 font-medium rounded-lg transition-colors ${
                isUserConnected
                  ? "bg-gradient-to-br from-green-700 to-green-900 text-white"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              Inscription
            </Link>
          </div>
        </div>
      </nav>

      {/* Contenu : Login ou Register
      <main className="py-12">
        <Outlet />
      </main> */}
    </div>
  );
};

export default AuthLayout;
