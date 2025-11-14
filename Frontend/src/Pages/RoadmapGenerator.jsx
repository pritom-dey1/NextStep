import { useState } from "react";
import axios from "axios";

export default function RoadmapGenerator() {
  const [skills, setSkills] = useState("");
  const [targetRole, setTargetRole] = useState("");
  const [weeks, setWeeks] = useState(12);
  const [hours, setHours] = useState(10);
  const [loading, setLoading] = useState(false);
  const [roadmap, setRoadmap] = useState("");

  const handleGenerate = async () => {
    if (!skills || !targetRole) return;

    setLoading(true);
    setRoadmap("");

    try {
      const res = await axios.post("http://127.0.0.1:8000/roadmap/generate/", {
        skills: skills.split(",").map(s => s.trim()),
        target_role: targetRole,
        weeks: parseInt(weeks),
        hours: parseInt(hours),
      });

      setRoadmap(res.data.roadmap);
    } catch (err) {
      console.error(err);
      setRoadmap("❌ Failed to generate roadmap");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(roadmap);
    alert("Copied!");
  };

  const handleDownload = () => {
    const blob = new Blob([roadmap], { type: "text/plain" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "career_roadmap.txt";
    link.click();
  };

  return (
    <div className="max-w-3xl mx-auto p-6 mt-10">
      <h1 className="text-3xl mt-6 uppercase font-bold text-center mb-6">
        Career Roadmap Generator
      </h1>

      {/* Form */}
      <div className="bg-white shadow p-6 rounded-lg space-y-4">

        <div>
          <label className="font-semibold">Your Skills (comma separated)</label>
          <input
            type="text"
            placeholder="HTML, CSS, React..."
            className="w-full p-3 border rounded-lg"
            value={skills}
            onChange={(e) => setSkills(e.target.value)}
          />
        </div>

        <div>
          <label className="font-semibold">Target Role</label>
          <input
            type="text"
            placeholder="Frontend Developer"
            className="w-full p-3 border rounded-lg"
            value={targetRole}
            onChange={(e) => setTargetRole(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="font-semibold">Duration (weeks)</label>
            <input
              type="number"
              className="w-full p-3 border rounded-lg"
              value={weeks}
              onChange={(e) => setWeeks(e.target.value)}
            />
          </div>

          <div>
            <label className="font-semibold">Hours per week</label>
            <input
              type="number"
              className="w-full p-3 border rounded-lg"
              value={hours}
              onChange={(e) => setHours(e.target.value)}
            />
          </div>
        </div>

        <button
          onClick={handleGenerate}
          disabled={loading}
          className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
        >
          {loading ? "Generating..." : "Generate Roadmap"}
        </button>
      </div>

      {/* Output */}
      {roadmap && (
        <div className="mt-6 bg-gray-100 p-6 rounded-lg shadow">
          <h2 className="text-xl font-bold mb-3">Your Career Roadmap</h2>

          <pre className="whitespace-pre-wrap text-gray-800">{roadmap}</pre>

          <div className="flex gap-3 mt-4">
            <button
              onClick={handleCopy}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
            >
              Copy
            </button>

            <button
              onClick={handleDownload}
              className="px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-800"
            >
              Download (.txt)
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
