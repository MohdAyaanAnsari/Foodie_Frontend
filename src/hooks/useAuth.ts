import { useEffect, useState } from "react";
import authChecker, { type User } from "../utils/authChecker";

const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkUser = async () => {
      const userData = await authChecker();

      setUser(userData);
      setLoading(false);
    };

    checkUser();
  }, []);

  return {
    user,
    isAuthenticated: !!user,
    loading,
  };
};

export default useAuth;