import React, { useState, type Dispatch, type SetStateAction } from 'react'
import { useNavigate } from 'react-router';
import Loader from '../utils/Loader';

interface RegisterProps {
  setisAccCreated: Dispatch<SetStateAction<boolean>>;
}

const RegisterPage = ({ setisAccCreated }: RegisterProps) => {

  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>();


  const handleSubmit = async (e: React.FormEvent) => {

    e.preventDefault(); // Empêche la page de se recharger quand on soumet le formilaire

    try {

      const url = import.meta.env.VITE_API_BASE_URL;
      const URL = `${url}/api/v1/auth/register`;

      const res = await fetch(URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          password,
          confirm: confirmPassword,
          firstname,
          lastname
        })

      })

      const data = await res.json();

      if (!res.ok) {
        setError(data.error);
        return;
      }
      setIsLoading(true);

      setTimeout(() => {
        navigate("/auth/login");
      }, 800);

      setisAccCreated(true);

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


  return (
    <>
      <div className='w-full'>
        {
          isLoading && <Loader />
        }
      </div>
      <div className="mx-auto my-10 px-4">
        <div className="max-w-[450px] mx-auto custom-shadow shadow-[var(--shadow)] rounded-lg">
          {!isLoading &&
            <div className="bg-white p-8 rounded-xl">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-12 text-center">
                Inscription
              </h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Lastname */}
                <div>
                  <label
                    htmlFor="lastname"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Nom
                  </label>
                  <input
                    id="lastname"
                    type="lastname"
                    value={lastname}
                    onFocus={(e) => e.target.scrollIntoView({ behavior: "smooth", block: "center" })}
                    onChange={(e) => setLastname(e.target.value)}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-2 focus:border-(--green-dark)"
                    placeholder="Nom"
                  />
                </div>

                {/* Firstname */}
                <div>
                  <label
                    htmlFor="firstname"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Prenom
                  </label>
                  <input
                    id="firstname"
                    type="firstname"
                    value={firstname}
                    onFocus={(e) => e.target.scrollIntoView({ behavior: "smooth", block: "center" })}
                    onChange={(e) => setFirstname(e.target.value)}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-2 focus:border-(--green-dark)"
                    placeholder="firstname"
                  />
                </div>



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

                {/* Confiramtion du mot de passe */}
                <div>
                  <label
                    htmlFor="confirmpassword"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Confirmer le mot de passe
                  </label>
                  <input
                    id="confirmpassword"
                    type="confirmpassword"
                    value={confirmPassword}
                    onFocus={(e) => e.target.scrollIntoView({ behavior: "smooth", block: "center" })}
                    onChange={(e) => setConfirmPassword(e.target.value)}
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
                  Créer un compte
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
}

export default RegisterPage



