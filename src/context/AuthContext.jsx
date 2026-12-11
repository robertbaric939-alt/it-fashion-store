import { createContext, useContext, useState } from "react";
import { getUsers, loginUser } from "../services/apiClient.js";

const AuthContext = createContext(null);
const STORAGE_KEY = "user";

// Prijava se čuva u sessionStorage (važi tokom sesije).
// Ako korisnik označi "Remember me", čuva se i u localStorage.
function loadUser() {
  try {
    const saved =
      sessionStorage.getItem(STORAGE_KEY) || localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(loadUser);

  async function login(email, password, remember = false) {
    const data = await loginUser({ email, password });

    // login vraća token; ID korisnika tražimo u listi korisnika
    const users = await getUsers();
    const found = users.find((u) => u.username === email || u.email === email);

    const loggedUser = {
      id: found ? found.id : null,
      email,
      token: data.token,
      expiresAt: data.expiresAt,
    };

    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(loggedUser));
    if (remember) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(loggedUser));
    }
    setUser(loggedUser);
    return loggedUser;
  }

  function logout() {
    sessionStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
  }

  const value = {
    user,
    userId: user?.id ?? null,
    isLoggedIn: Boolean(user),
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
