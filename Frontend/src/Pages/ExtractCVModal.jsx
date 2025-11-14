import { useState, useContext, useEffect } from "react";
import { UserContext } from "../../context/UserContext";
import axios from "axios";
import ExtractCVResultModal from "./ExtractCVResultModal";

export default function ExtractCVModal({ user, onClose }) {
  const { setUser } = useContext(UserContext);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [result, setResult] = useState("");

  useEffect(() => {
    // Auto-run analysis if CV exists
    if (user?.user_profile?.cv_file) {
      handleAnalyze();
    } else {
      setMessage("❌ No CV found in your profile. Please upload one first.");
    }
  }, []);

  const handleAnalyze = async () => {
    if (!user?.user_profile?.cv_file) return;

    setLoading(true);
    setMessage("");
    setResult("");

    const token = localStorage.getItem("access");

    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/ai/extract-skills/",
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      const data = res.data;

      // data.analysis is string
      const analysisText = data.analysis || "";

      setResult(analysisText);

      // Extract key skills for context update
      const keySkillsLine = analysisText
        .split("Key Skills:")[1]
        ?.split("\n")[0]
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);

      setUser((prev) => ({
        ...prev,
        user_profile: {
          ...prev.user_profile,
          skills: keySkillsLine || [],
        },
      }));

      setMessage("✅ Skills extracted successfully!");
    } catch (err) {
      console.error(err.response || err);
      setMessage("❌ Failed to extract skills");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="fixed inset-0 flex justify-center items-center bg-black/60 p-5 z-50">
        <div className="bg-white p-6 rounded-xl w-full max-w-xl shadow-lg relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-500 font-bold hover:text-gray-800"
          >
            X
          </button>
          <h2 className="text-xl font-bold mb-4 text-center">
            Analyze CV & Extract Skills
          </h2>
          {message && <p className="mb-3 text-sm text-center">{message}</p>}
          <button
            onClick={handleAnalyze}
            disabled={loading}
            className="bg-purple-600 text-white px-5 py-2 rounded-lg hover:bg-purple-700 transition w-full"
          >
            {loading ? "Processing..." : "Analyze CV"}
          </button>
        </div>
      </div>

      {result && (
        <ExtractCVResultModal
          result={result}
          onClose={() => setResult("")}
        />
      )}
    </>
  );
}
