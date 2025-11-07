import { createContext, useContext, useState, useEffect } from "react";

// ✅ Create context
export const AdminAuthContext = createContext();

// ✅ Custom hook
export const useAdminAuth = () => {
  const context = useContext(AdminAuthContext);
  if (!context) {
    throw new Error("useAdminAuth must be used within an AdminAuthProvider");
  }
  return context;
};

// ✅ Provider
export const AdminAuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    const adminData = localStorage.getItem("adminData");

    if (token && adminData) {
      setAdmin(JSON.parse(adminData));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    // Mock authentication
    if (email === "admin@foodexpress.com" && password === "admin123") {
      const adminData = {
        id: 1,
        name: "Admin User",
        email: "admin@foodexpress.com",
        role: "super_admin",
      };

      localStorage.setItem("adminToken", "mock-admin-token");
      localStorage.setItem("adminData", JSON.stringify(adminData));
      setAdmin(adminData);

      return { success: true };
    } else {
      return {
        success: false,
        message: "Invalid credentials",
      };
    }
  };

  const logout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminData");
    setAdmin(null);
  };

  return (
    <AdminAuthContext.Provider value={{ admin, login, logout, loading }}>
      {children}
    </AdminAuthContext.Provider>
  );
};
