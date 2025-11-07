import { createContext, useContext, useEffect, useState } from 'react';
import type { User } from '../@types';

type AuthContextProviderProps = {
  children: React.ReactNode;
};

type AuthContextType = {
  user: User | null;
  token: string;
  isUserConnected: boolean;
  setUser: (user: User | null) => void;
  setToken: React.Dispatch<React.SetStateAction<string>>,
  setIsUserConnected: React.Dispatch<React.SetStateAction<boolean>>

};

export const AuthContext =
  createContext<AuthContextType | undefined>(undefined);

export default function AuthContextProvider({
  children,
}: AuthContextProviderProps) {

  // VALEURS À CALCULER, DÉFINIR POUR LES DIFFUSER
  // état, effet…


  const [user, setUser] = useState<User | null>(() => {
    const savedUser = localStorage.getItem("user")
    return savedUser ? JSON.parse(savedUser) : null
  });
  const [token, setToken] = useState(() => {
    const savedToken = localStorage.getItem("token")
    return savedToken ? savedToken : ""
  });
  const [isUserConnected, setIsUserConnected] = useState(
    () => {
      const isUserSaved = localStorage.getItem("isUserConnected")
      return isUserSaved ? JSON.parse(isUserSaved) : false
    }
  );


  const contextValues = {
    user,
    token,
    isUserConnected,
    setUser,
    setIsUserConnected,
    setToken
  };

  console.log(token);
  console.log(user);
  console.log(isUserConnected);

  return (
    <AuthContext.Provider value={contextValues}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  // type AuthContextType | undefined

  if (!context) {
    //type undefined
    throw new Error(
      'useAuth doit être utilisé dans AuthContextProvider',
    );
  }

  return context;  // type AuthContextType
}