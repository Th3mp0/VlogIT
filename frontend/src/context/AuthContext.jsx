import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();
const API_URL = "http://localhost:5000/api/auth";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("vlogit_user");
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem("vlogit_token") || "");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const verifyUser = async () => {
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const res = await fetch(`${API_URL}/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (res.ok) {
          const userData = await res.json();
          setUser(userData);
          localStorage.setItem("vlogit_user", JSON.stringify(userData));
        } else {
          logout();
        }
      } catch (err) {
        console.error("Eroare verificare sesiune:", err);
      } finally {
        setLoading(false);
      }
    };

    verifyUser();
  }, [token]);

  const register = async (numeOrData, email, telefon, password) => {
    const payload =
      typeof numeOrData === "object"
        ? numeOrData
        : { nume: numeOrData, email, telefon, password };

    const res = await fetch(`${API_URL}/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await res.json();
    if (!res.ok) {
      return { success: false, message: data.message || "Eroare la inregistrare." };
    }

    setToken(data.token);
    setUser(data.user);
    localStorage.setItem("vlogit_token", data.token);
    localStorage.setItem("vlogit_user", JSON.stringify(data.user));
    return { success: true };
  };

  const login = async (email, password) => {
    const res = await fetch(`${API_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();
    if (!res.ok) {
      return { success: false, message: data.message || "Email sau parola incorecta." };
    }

    setToken(data.token);
    setUser(data.user);
    localStorage.setItem("vlogit_token", data.token);
    localStorage.setItem("vlogit_user", JSON.stringify(data.user));
    return { success: true };
  };

  const logout = () => {
    setToken("");
    setUser(null);
    localStorage.removeItem("vlogit_token");
    localStorage.removeItem("vlogit_user");
  };

  const updateProfile = async (numeOrData, telefon) => {
    const payload =
      typeof numeOrData === "object" ? numeOrData : { nume: numeOrData, telefon };

    const res = await fetch(`${API_URL}/profile`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });

    const data = await res.json();
    if (!res.ok) {
      return { success: false, message: data.message || "Eroare la actualizare." };
    }

    setUser(data);
    localStorage.setItem("vlogit_user", JSON.stringify(data));
    return { success: true };
  };

  const forgotPassword = async (email) => {
    const res = await fetch(`${API_URL}/forgot-password`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });

    const data = await res.json();
    return { success: res.ok, message: data.message };
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        isAuthenticated: !!user,
        register,
        login,
        logout,
        updateProfile,
        forgotPassword,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);