import { jwtDecode, type JwtPayload } from 'jwt-decode';
import { createContext, useContext, useEffect, useState } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
}

interface AuthContextProps {
  user: User | null;
  token: string | null;
  setSession: (token: string) => void;
  removeSession: () => void;
}

interface CustomJwtPayload extends JwtPayload {
  id: string;
  name: string;
  email: string;
}

const AuthContext = createContext<AuthContextProps | null>(null);

function decodeToken(token: string) {
  if (!token) return null;
  try {
    const decoded = jwtDecode<CustomJwtPayload>(token);
    const payload = {
      id: decoded.id,
      name: decoded.name,
      email: decoded.email,
    };
    console.log(payload);
    return payload;
  } catch (e) {
    console.error(e);
  }
}

function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);

  // useEffect(() => {

  // }, []);

  function setSession(token: string) {
    localStorage.setItem('token', token);
    setToken(token);
    setUser(decodeToken(token) as User);
  }

  function removeSession() {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ setSession, removeSession, token, user }}>
      {children}
    </AuthContext.Provider>
  );
}

function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('Can only use AuthContext from within an AuthProvider');
  }
  return context;
}

export { AuthProvider, useAuth };
