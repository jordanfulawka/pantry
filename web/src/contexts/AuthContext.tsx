import { createContext } from 'react';

interface AuthContextProps {
  id: string;
  name: string;
  email: string;
}

const AuthContext = createContext<AuthContextProps | null>(null);

function AuthProvider({ children }: { children: React.ReactNode }) {
  return <AuthContext.Provider>{children}</AuthContext.Provider>;
}
