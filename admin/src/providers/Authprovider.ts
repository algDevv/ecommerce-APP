import { AuthProvider } from "react-admin";

type LoginPayload = {
  email: string;
  password: string;
};

const apiUrl = "http://localhost:3000/api/v1";

export const authProvider: AuthProvider = {
  // Connexion avec email + mot de passe
  login: async ({ email, password }: LoginPayload) => {
    const response = await fetch(`${apiUrl}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    if (!response.ok) {
      const text = await response.text();
      throw new Error(text || "Échec de la connexion");
    }

    const data = await response.json();

    console.log(data);

    const token = data.token.token;
    if (!token) throw new Error("Aucun token renvoyé par le serveur");

    localStorage.setItem("auth_token", token);

    if (data.currentUser.role !== "admin") throw new Error("Unauthorized user");

    if (data.currentUser)
      localStorage.setItem("auth_user", JSON.stringify(data.currentUser));

    return Promise.resolve();
  },

  logout: async () => {
    localStorage.removeItem("auth_token");
    localStorage.removeItem("auth_user");
    return Promise.resolve();
  },

  checkError: async (error) => {
    const status = error.status || (error.response && error.response.status);
    if (status === 401 || status === 403) {
      localStorage.removeItem("auth_token");
      localStorage.removeItem("auth_user");
      return Promise.reject();
    }
    return Promise.resolve();
  },

  checkAuth: async () => {
    const token = localStorage.getItem("auth_token");
    return token ? Promise.resolve() : Promise.reject();
  },

  getPermissions: async () => {
    const userJson = localStorage.getItem("auth_user");
    if (!userJson) return Promise.resolve([]);
    const user = JSON.parse(userJson);
    return Promise.resolve(user.roles || []);
  },

  getIdentity: async () => {
    const userJson = localStorage.getItem("auth_user");
    if (!userJson) return Promise.resolve(undefined as any);
    const user = JSON.parse(userJson);
    return Promise.resolve({
      id: user.id,
      fullName: user.name || user.email,
      email: user.email,
    });
  },
};

export default authProvider;
