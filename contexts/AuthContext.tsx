import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

interface User {
  id_user: string;
  email: string;
  role: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isAdopter: boolean;
  isShelter: boolean;
  loginAsAdopter: (user: User, token: string) => Promise<void>;
  loginAsShelter: (user: User, token: string) => Promise<void>;
  logout: () => Promise<void>;
  syncFromStorage: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);

  const isAuthenticated = !!token;
  const isAdopter = user?.role === "adopter";
  const isShelter = user?.role === "shelter";

  const syncFromStorage = async () => {
    try {
      const storedToken = await AsyncStorage.getItem("token");
      const storedUserRole = await AsyncStorage.getItem("userRole");
      const storedUserEmail = await AsyncStorage.getItem("userEmail");
      const storedUserId = await AsyncStorage.getItem("userId");

      if (storedToken && storedUserRole && storedUserEmail && storedUserId) {
        setToken(storedToken);
        setUser({
          id_user: storedUserId,
          email: storedUserEmail,
          role: storedUserRole,
        });
      }
    } catch (error) {
      console.error("Error syncing auth from storage:", error);
    }
  };

  const loginAsAdopter = async (userData: User, authToken: string) => {
    setUser({ ...userData, role: "adopter" });
    setToken(authToken);

    await AsyncStorage.setItem("token", authToken);
    await AsyncStorage.setItem("userRole", "adopter");
    await AsyncStorage.setItem("userEmail", userData.email);
    await AsyncStorage.setItem("userId", userData.id_user);
    await AsyncStorage.setItem("isAuthenticated", "true");
  };

  const loginAsShelter = async (userData: User, authToken: string) => {
    setUser({ ...userData, role: "shelter" });
    setToken(authToken);

    await AsyncStorage.setItem("token", authToken);
    await AsyncStorage.setItem("userRole", "shelter");
    await AsyncStorage.setItem("userEmail", userData.email);
    await AsyncStorage.setItem("userId", userData.id_user);
    await AsyncStorage.setItem("isAuthenticated", "true");
  };

  const logout = async () => {
    setUser(null);
    setToken(null);

    const keys = [
      "token",
      "userRole",
      "isAuthenticated",
      "userEmail",
      "userId",
      "rememberedAdopterEmail",
      "rememberedShelterEmail",
    ];

    await AsyncStorage.multiRemove(keys);
  };

  useEffect(() => {
    syncFromStorage();
  }, []);

  const value: AuthContextType = {
    user,
    token,
    isAuthenticated,
    isAdopter,
    isShelter,
    loginAsAdopter,
    loginAsShelter,
    logout,
    syncFromStorage,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
