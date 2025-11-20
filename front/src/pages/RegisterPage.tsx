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
  const [showPassword, setShowPassword] = useState(false);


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
                  <div className='relative'>
                    <input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onFocus={(e) => e.target.scrollIntoView({ behavior: "smooth", block: "center" })}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-2 focus:border-(--green-dark)"
                      placeholder="••••••••"
                    />
                     <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-2 top-1/2 -translate-y-1/2 p-1"
                        >
                          {showPassword ?
                            <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="w-6 h-6" viewBox="0 0 16 16">
                              <path d="M10.5 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0"/>
                              <path d="M0 8s3-5.5 8-5.5S16 8 16 8s-3 5.5-8 5.5S0 8 0 8m8 3.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7"/>
                            </svg>
                          :
                            <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="w-6 h-6" viewBox="0 0 16 16">
                              <path d="m10.79 12.912-1.614-1.615a3.5 3.5 0 0 1-4.474-4.474l-2.06-2.06C.938 6.278 0 8 0 8s3 5.5 8 5.5a7 7 0 0 0 2.79-.588M5.21 3.088A7 7 0 0 1 8 2.5c5 0 8 5.5 8 5.5s-.939 1.721-2.641 3.238l-2.062-2.062a3.5 3.5 0 0 0-4.474-4.474z"/>
                              <path d="M5.525 7.646a2.5 2.5 0 0 0 2.829 2.829zm4.95.708-2.829-2.83a2.5 2.5 0 0 1 2.829 2.829zm3.171 6-12-12 .708-.708 12 12z"/>
                            </svg>
                          }
                    </button>
                  </div>

                </div>

                {/* Confiramtion du mot de passe */}
                <div>
                  <label
                    htmlFor="confirmpassword"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Confirmer le mot de passe
                  </label>
                  <div className='relative'>
                    <input
                      id="confirmpassword"
                      type={showPassword ? 'text' : 'password'}
                      value={confirmPassword}
                      onFocus={(e) => e.target.scrollIntoView({ behavior: "smooth", block: "center" })}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-2 focus:border-(--green-dark)"
                      placeholder="••••••••"
                    />
                     <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-2 top-1/2 -translate-y-1/2 p-1"
                        >
                          {showPassword ?
                            <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="w-6 h-6" viewBox="0 0 16 16">
                              <path d="M10.5 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0"/>
                              <path d="M0 8s3-5.5 8-5.5S16 8 16 8s-3 5.5-8 5.5S0 8 0 8m8 3.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7"/>
                            </svg>
                          :
                            <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="w-6 h-6" viewBox="0 0 16 16">
                              <path d="m10.79 12.912-1.614-1.615a3.5 3.5 0 0 1-4.474-4.474l-2.06-2.06C.938 6.278 0 8 0 8s3 5.5 8 5.5a7 7 0 0 0 2.79-.588M5.21 3.088A7 7 0 0 1 8 2.5c5 0 8 5.5 8 5.5s-.939 1.721-2.641 3.238l-2.062-2.062a3.5 3.5 0 0 0-4.474-4.474z"/>
                              <path d="M5.525 7.646a2.5 2.5 0 0 0 2.829 2.829zm4.95.708-2.829-2.83a2.5 2.5 0 0 1 2.829 2.829zm3.171 6-12-12 .708-.708 12 12z"/>
                            </svg>
                          }
                    </button>
                  </div>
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



