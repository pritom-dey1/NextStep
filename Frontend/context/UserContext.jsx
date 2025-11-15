import { createContext, useState, useEffect } from "react";
import api from "../src/apis/axios";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [loading, setLoading] = useState(true);

  const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";

  const prependBaseURL = (file) => {
    if (!file) return null;
    if (file.startsWith("http")) return file;
    return `${BASE_URL}${file}`;
  };

  const fetchProfile = async () => {
    const token = localStorage.getItem("access");
    if (!token) {
      setLoading(false);
      return;
    }

    try {
      const res = await api.get("/accounts/dashboard/", {
        headers: { Authorization: `Bearer ${token}` },
      });

      const profile = res.data.user_profile || {};

      if (profile.profile_image) profile.profile_image = prependBaseURL(profile.profile_image);
      if (profile.cv_file) profile.cv_file = prependBaseURL(profile.cv_file);

      const userData = { ...res.data, user_profile: profile };
      setUser(userData);
      localStorage.setItem("user", JSON.stringify(userData));
    } catch (err) {
      console.error("❌ Failed to fetch profile:", err);
      logout();
    } finally {
      setLoading(false);
    }
  };

  const updateUser = (updatedData) => {
    setUser((prev) => {
      const newUserProfile = {
        ...(prev?.user_profile || {}),
        ...(updatedData.user_profile || updatedData),
        profile_image: prependBaseURL(
          updatedData.profile_image || prev?.user_profile?.profile_image
        ),
        cv_file: prependBaseURL(updatedData.cv_file || prev?.user_profile?.cv_file),
      };
      const newData = { ...prev, ...updatedData, user_profile: newUserProfile };
      localStorage.setItem("user", JSON.stringify(newData));
      return newData;
    });
  };

  const logout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    localStorage.removeItem("user");
    setUser(null);
  };

  useEffect(() => {
    // যদি user না থাকে, API call
    if (!user) fetchProfile();
    else setLoading(false);
  }, []);

  return (
    <UserContext.Provider
      value={{ user, setUser, updateUser, fetchProfile, logout, loading }}
    >
      {children}
    </UserContext.Provider>
  );
};
