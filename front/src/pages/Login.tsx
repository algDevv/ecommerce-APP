import { useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../Context/AuthContext";
import Loader from "../utils/Loader";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const { token, user, setUser, setIsUserConnected, setToken } = useAuth();


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // Empêche la page de se recharger quand on soumet le formilaire
    try {
      setIsLoading(true);
      const URL = "http://localhost:3000/api/v1/auth/login";

      const [res] = await Promise.all([
        fetch(URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password })
        }),
        new Promise((resolve) => setTimeout(resolve, 800)) // affiche le loader plus longtemps
      ]);

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const data = await res.json();
      setUser(data.currentUser);
      setIsUserConnected(true);
      setToken(data.token.token);
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message);
      } else if (typeof error === "string") {
        setError(error);
      }
    }
    setIsLoading(false);
    // redirige juste vers l'accueil
    navigate("/");
  };



  return (
    <div className="max-w-[500px] mx-auto my-30">
      {
        isLoading && <Loader />
      }
      {!isLoading && <div className="bg-white rounded-lg shadow-md p-8 mx-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
          Connexion
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-700 focus:border-transparent"
              placeholder="votre@email.com"
            />
          </div>

          {/* Mot de passe */}
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Mot de passe
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-700 focus:border-transparent"
              placeholder="••••••••"
            />
          </div>

          {/* Bouton */}
          <button
            type="submit"
            className="w-full bg-gradient-to-br from-green-700 to-green-900 text-white py-2 rounded-lg font-medium hover:bg-green-800 hover:scale-102 transition-colors"
          >
            Se connecter
          </button>
        </form>
      </div>}
    </div>
  );
};
export default Login;
