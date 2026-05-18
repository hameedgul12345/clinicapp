import { useEffect, useState } from "react";
import axios from "axios";
import { serverUrl } from "../config";

interface User {
  _id?: string;
  name?: string;
  email?: string;
  role?: string;
}

const useUser = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
      

        const res = await axios.get(`${serverUrl}/api/auth/users/me`, {
         withCredentials: true,
        });

        setUser(res.data.user);
        console.log(res.data.user,"user")
      } catch (error) {
        console.log("User fetch failed:", error);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  return { user, loading };
};

export default useUser;