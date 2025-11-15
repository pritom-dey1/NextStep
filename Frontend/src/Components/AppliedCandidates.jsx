import { useEffect, useState } from "react";
import api from "../apis/axios";
import { useNavigate } from "react-router-dom";
import io from "socket.io-client";

const SOCKET_SERVER_URL = "http://localhost:5000";

export default function AppliedCandidates() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedApplicant, setSelectedApplicant] = useState(null);
  const [socket, setSocket] = useState(null);

  const navigate = useNavigate();

  // ------------------ Initialize Socket ------------------
  useEffect(() => {
    const s = io(SOCKET_SERVER_URL);
    setSocket(s);

    return () => s.disconnect();
  }, []);

  // ---------------- Fetch Applications ----------------
  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const token = localStorage.getItem("access");
        const res = await api.get("/jobs/recruiter/applied/", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setApplications(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, []);

  // ---------------- Make Interview Call ----------------
  const handleMakeCall = (app) => {
    if (!socket) return;
    // Emit to server
    socket.emit("call-user", {
      candidateId: app.id,
      roomId: app.job.id,
    });
    alert(`Interview call request sent to ${app.name}`);
  };

  if (loading)
    return (
      <p className="text-center mt-10 text-gray-600">Loading applicants...</p>
    );

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex flex-col items-center py-10">
        <h2 className="text-3xl font-bold mb-6 text-gray-800">
          Applied Candidates
        </h2>

        {applications.length === 0 ? (
          <p className="text-gray-600">No applicants found.</p>
        ) : (
          <div className="overflow-x-auto w-full">
            <table className="table-auto w-full border-collapse shadow-md rounded-lg overflow-hidden">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-6 py-3 text-left text-gray-700 font-semibold">
                    Name
                  </th>
                  <th className="px-6 py-3 text-left text-gray-700 font-semibold">
                    Email
                  </th>
                  <th className="px-6 py-3 text-left text-gray-700 font-semibold">
                    Reason
                  </th>
                  <th className="px-6 py-3 text-left text-gray-700 font-semibold">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {applications.map((app) => (
                  <tr key={app.id}>
                    <td className="px-6 py-4 font-medium">{app.name}</td>
                    <td className="px-6 py-4">{app.email}</td>
                    <td className="px-6 py-4">{app.reason}</td>
                    <td className="px-6 py-4 space-x-2">
                      <button
                        onClick={() => setSelectedApplicant(app)}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                      >
                        View Info
                      </button>
                      <button
                        onClick={() => handleMakeCall(app)}
                        className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                      >
                        Make Interview Call
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ---------------- Applicant Modal ---------------- */}
      {selectedApplicant && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl w-full max-w-md p-6 shadow-lg relative">
            <button
              onClick={() => setSelectedApplicant(null)}
              className="absolute top-3 right-3 text-gray-600 text-lg font-bold"
            >
              ✕
            </button>
            <h3 className="text-2xl font-bold mb-4 text-gray-800">
              Applicant Info
            </h3>
            <div className="space-y-3 text-gray-700">
              <p>
                <span className="font-semibold">Name:</span>{" "}
                {selectedApplicant.name}
              </p>
              <p>
                <span className="font-semibold">Email:</span>{" "}
                {selectedApplicant.email}
              </p>
              <p>
                <span className="font-semibold">Reason:</span>{" "}
                {selectedApplicant.reason}
              </p>
              {selectedApplicant.cv && (
                <p>
                  <span className="font-semibold">CV:</span>{" "}
                  <a
                    href={selectedApplicant.cv}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 underline"
                  >
                    View CV
                  </a>
                </p>
              )}
              <button
                onClick={() => {
                  handleMakeCall(selectedApplicant);
                  setSelectedApplicant(null);
                }}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition mt-2"
              >
                Make Interview Call
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
