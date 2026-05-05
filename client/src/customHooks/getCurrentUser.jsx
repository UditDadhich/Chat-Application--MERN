import axios from "axios";
import { useEffect } from "react";
import { setUserData } from "../redux/userSlice";
import { useDispatch } from "react-redux";

const useGetCurrentUser = (setLoading) => {
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get(
          "http://localhost:8000/api/user/current",
          { withCredentials: true }
        );

        dispatch(setUserData(res.data));
      } catch (error) {
        dispatch(setUserData(null));
      } finally {
        if (setLoading) setLoading(false); // 🔥 IMPORTANT
      }
    };

    fetchUser();
  }, []);
};

export default useGetCurrentUser;