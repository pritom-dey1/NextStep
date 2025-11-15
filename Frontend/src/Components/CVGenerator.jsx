import { useState, useEffect } from "react";
import axios from "axios";

export default function CVGenerator() {
  const [cvText, setCvText] = useState("");
  const [loading, setLoading] = useState(false);
  const [userProfile, setUserProfile] = useState(null);
  const [profileLoading, setProfileLoading] = useState(true);

  const BASE_URL = "http://127.0.0.1:8000";

  // ------------------- Fetch user profile -------------------
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("access");
        const res = await axios.get(`${BASE_URL}/api/accounts/profile/`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUserProfile(res.data);
      } catch (err) {
        console.error("Failed to fetch user profile:", err);
      } finally {
        setProfileLoading(false);
      }
    };
    fetchProfile();
  }, []);

  // ------------------- Generate CV -------------------
  const generateCV = async () => {
    if (!userProfile) return;
    setLoading(true);
    try {
      const res = await axios.post(
        `${BASE_URL}/ai/generate-cv/`,
        JSON.stringify(userProfile),
        { headers: { "Content-Type": "application/json" } }
      );
      setCvText(res.data.cv);
    } catch (err) {
      console.error(err);
      setCvText(err.response?.data?.error || "CV generation failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  if (profileLoading)
    return (
      <p className="text-center mt-10 text-gray-700">
        Loading profile...
      </p>
    );

  return (
    <div className="w-full py-30 flex items-center justify-center">
      <div className="max-w-3xl mx-auto p-6 bg-white shadow-lg rounded-2xl mt-10">
        <h2 className="text-2xl font-bold mb-4 text-center text-gray-800">
          AI-Powered CV Generator
        </h2>

        <p className="text-gray-600 mb-6 text-center">
          Click the button below to generate a professional CV based on your profile data.
        </p>

        <div className="flex justify-center mb-6">
          <button
            onClick={generateCV}
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition duration-300"
          >
            {loading && (
              <svg
                className="animate-spin h-5 w-5 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                ></path>
              </svg>
            )}
            {loading ? "Generating..." : "Generate CV"}
          </button>
        </div>

        {cvText && (
          <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 whitespace-pre-wrap text-gray-800 shadow-inner">
            {cvText}
          </div>
        )}
      </div>
    </div>
  );
}
