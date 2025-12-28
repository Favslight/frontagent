"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import { getCurrentUser } from "@/lib/api/auth";
import { logout } from "@/lib/api/auth";
import { User } from "@/lib/types/auth";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

interface UserContextType {
  user: User | null;
  loading: boolean;
  refetch: () => Promise<void>;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

// Expected role for this dashboard (AGENT for broker dashboard)
const EXPECTED_ROLE = "AGENT";

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const fetchUser = async () => {
    try {
      const response = await getCurrentUser();
      const userData = response.data;
      
      // Check if user role matches expected role
      if (userData.role !== EXPECTED_ROLE) {
        toast.error(`Access denied. This dashboard is for ${EXPECTED_ROLE}s only.`);
        await logout();
        router.push("/auth/login");
        return;
      }
      
      setUser(userData);
    } catch (error) {
      console.error("Failed to fetch user:", error);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  return (
    <UserContext.Provider value={{ user, loading, refetch: fetchUser }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
}
