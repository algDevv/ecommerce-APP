import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../Context/AuthContext";
import Loader from "../utils/Loader";

interface LoginProps {
  isAccCreated: boolean;
}

const Login = ({ isAccCreated }: LoginProps) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>();
  const { setUser, setIsUserConnected, setToken } = useAuth();
  const [showMessage, setShowMessage] = useState(isAccCreated)


  const handleSubmit = async (e: React.FormEvent) => {

    e.preventDefault(); // Empêche la page de se recharger quand on soumet le formilaire

    try {

      const url = import.meta.env.VITE_API_BASE_URL;
      const URL = `${url}/api/v1/auth/login`;

      const res = await fetch(URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })

      })

      const data = await res.json();

      if (!res.ok) {
        setError(data.error);
        return;
      }

      setIsLoading(true);
      setUser(data.currentUser);
      setIsUserConnected(true);
      setToken(data.token.token);

      localStorage.setItem("token", data.token.token);
      localStorage.setItem("user", JSON.stringify(data.currentUser));
      localStorage.setItem("isUserConnected", "true");

      setTimeout(() => {
        navigate("/");
      }, 800);

    } catch (error) {

      if (error instanceof Error) {
        console.log(error.message)
      } else if (typeof error === "string") {
        console.log(error)
      }
    } finally {
      setTimeout(() => {
        setIsLoading(false);
      }, 900);
    }
  };

  useEffect(() => {
    if (showMessage)
      setTimeout(() => {
        setShowMessage(false);
      }, 5000);
  })

  return (
    <>
      <div className="w-full">
        {
          isLoading && <Loader />
        }
        {showMessage && (
          <div className="absolute -top-10 left-0 transform translate-y-10 w-full py-2 text-center bg-(--green-dark) text-white text-sm">
            Votre compte a été créé avec succès ✅. Veuillez vous connecter.
          </div>
        )}
      </div>
      <div className="mx-auto my-10 px-4">
        <div className="max-w-[450px] mx-auto custom-shadow shadow-[var(--shadow)] rounded-lg">
          {!isLoading &&
            <div className="bg-white p-8 rounded-xl">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-10 text-center">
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
                    onFocus={(e) => e.target.scrollIntoView({ behavior: "smooth", block: "center" })}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-2 focus:border-(--green-dark)"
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
                    onFocus={(e) => e.target.scrollIntoView({ behavior: "smooth", block: "center" })}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-2 focus:border-(--green-dark)"
                    placeholder="••••••••"
                  />
                </div>

                {/* Bouton */}
                <button
                  type="submit"
                  className="w-full bg-(--green-dark) text-white py-2 mt-10 my-4 rounded-lg font-medium cursor-pointer hover:bg-green-800 hover:scale-102 transition-colors"
                >
                  Se connecter
                </button>
                <div className="w-full text-xs text-amber-800 md:text-sm">
                  {error && (
                    <>
                      {typeof error === "string" ? (
                        error.includes("✖") ? (
                          <> {error.split("✖")[1]?.trim()}</>
                        ) : (
                          error
                        )
                      ) : (
                        JSON.stringify(error)
                      )}
                    </>
                  )}
                </div>
              </form>

            </div>}
        </div>
      </div>
    </>
  );
};
export default Login;
