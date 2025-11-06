import { createContext, useContext, useEffect, useState } from 'react';
import type { User } from '../@types';

type AuthContextProviderProps = {
  children: React.ReactNode;
};

type AuthContextType = {
  user: User | null;
  token: string;
  isUserConnected: boolean;
  setUser: React.Dispatch<React.SetStateAction<User | null>>,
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


  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState("");
  const [isUserConnected, setIsUserConnected] = useState(false)


  console.log(token);
  console.log(user);


  const contextValues = {
    user,
    token,
    isUserConnected,
    setUser,
    setIsUserConnected,
    setToken
  };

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