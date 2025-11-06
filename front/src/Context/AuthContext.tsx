import { createContext, useContext, useState } from 'react';
import type { User } from '../@types';

type AuthContextProviderProps = {
  children: React.ReactNode;
};

type AuthContextType = {
  user : User | null;
};

export const AuthContext =
  createContext<AuthContextType | undefined>(undefined);

export default function AuthContextProvider({
  children,
}: AuthContextProviderProps) {


  const [user, setUser] = useState(null)



  // VALEURS À CALCULER, DÉFINIR POUR LES DIFFUSER
  // état, effet…

  const contextValues = {
    user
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