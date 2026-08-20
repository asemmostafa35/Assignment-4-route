import axios from "axios";
import { createContext, useEffect, useState } from "react";

export let AuthContext = createContext();

export function AuthContextProvider(props) {
  const [UserToken, setUserToken] = useState(() => {
    return localStorage.getItem("token");
  });

  const [UserProfile, setUserProfile] = useState(null);

  async function getUserData(token) {
    try {
      const { data } = await axios.get(
        "https://route-posts.routemisr.com/users/profile-data",
        {
          headers: {
            token: token,
          },
        },
      );

      console.log("User Profile:", data.data.user);

      setUserProfile(data.data.user);
    } catch (error) {
      console.log("Get User Data Error:", error);

      setUserProfile(null);
    }
  }

  useEffect(() => {
    if (UserToken) {
      getUserData(UserToken);
    } else {
      setUserProfile(null);
    }
  }, [UserToken]);

  return (
    <AuthContext.Provider
      value={{
        UserToken,
        setUserToken,
        UserProfile,
        setUserProfile,
      }}
    >
      {props.children}
    </AuthContext.Provider>
  );
}
