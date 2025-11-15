import React, { useEffect, useState } from "react";
import api from "../../apis/axios";

const Topjobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTopJobs = async () => {
      try {
        const token = localStorage.getItem("access");
        const res = await api.get("/jobs/", {
          headers: token
            ? { Authorization: `Bearer ${token}` }
            : undefined,
        });

        if (Array.isArray(res.data)) {
          setJobs(res.data.slice(0, 3));
        } else if (res.data.results) {
          setJobs(res.data.results.slice(0, 3));
        } else {
          setJobs([]);
        }
      } catch (err) {
        console.error("Failed to fetch jobs:", err);
        setJobs([]);
      } finally {
        setLoading(false);
      }
    };

    fetchTopJobs();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-10">
        <p>Loading top jobs...</p>
      </div>
    );
  }

  if (!jobs.length) {
    return <p className="py-10 text-center">No jobs found</p>;
  }

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold mb-12 text-gray-800">Top Jobs</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {jobs.map((job) => (
            <div
              key={job.id}
              className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center hover:scale-105 transform transition"
            >
              {/* Job image, fallback if no image */}
              <img
                src={
                  job.image_url
                    ? job.image_url
                    : "https://via.placeholder.com/400x200?text=Job+Image"
                }
                alt={job.title}
                className="w-full h-40 object-cover mb-4 rounded-lg"
              />

              <h3 className="text-xl font-semibold mb-2 text-gray-700">
                {job.title}
              </h3>
              <p className="text-gray-500 mb-2">{job.company}</p>
              <p className="text-sm text-gray-500 mb-2">
                {job.location} | {job.job_type} | {job.experience_level}
              </p>
              <p className="text-gray-600 text-center line-clamp-3">
                {job.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Topjobs;
