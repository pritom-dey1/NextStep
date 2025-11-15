import React, { useState } from "react";
import api from "../apis/axios";

export default function ApplyJobModal({ job, user, onClose }) {
  const [reason, setReason] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);

    try {
      const token = localStorage.getItem("access");

      const data = new FormData();
      data.append("job", job.id);
      data.append("name", user.full_name); 
      data.append("email", user.email);
      data.append("reason", reason);

      if (user?.user_profile?.cv_file) {
        data.append("cv", user.user_profile.cv_file); 
      }

      if (user?.user_profile?.cv_file) {
        data.append("cv_file", user.user_profile.cv_file);
      }

      await api.post("/applications/apply/", data, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Application submitted!");
      onClose();
    } catch (err) {
      console.error(err);
      alert("Failed to apply.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center p-4 z-50">
      <div className="bg-white p-6 rounded-xl w-full max-w-lg shadow-xl">
        <h2 className="text-xl font-bold mb-4">Apply for {job.title}</h2>

        <p>
          <b>Name:</b> {user.full_name}
        </p>
        <p className="mt-1">
          <b>Email:</b> {user.email}
        </p>

        <textarea
          placeholder="Why are you interested?"
          className="p-3 border rounded-lg w-full mt-4"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
        />

        <div className="flex justify-end gap-2 mt-5">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-400 text-white rounded-lg"
          >
            Close
          </button>

          <button
            onClick={handleSubmit}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg"
          >
            {loading ? "Submitting..." : "Submit"}
          </button>
        </div>
      </div>
    </div>
  );
}
