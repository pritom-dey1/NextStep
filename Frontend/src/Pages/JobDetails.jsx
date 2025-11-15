import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Helmet } from "react-helmet";
import api from "../apis/axios";
import JobFilterSidebar from "./JobFilterSidebar";
import ApplyJobModal from "../Components/ApplyJobModal";
import { UserContext } from "../../context/UserContext";

const JobDetails = () => {
  const { user } = useContext(UserContext);
  const { id } = useParams();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);

  const [openApply, setOpenApply] = useState(false);
  const [applyName, setApplyName] = useState("");
  const [applyEmail, setApplyEmail] = useState("");
  const [applyReason, setApplyReason] = useState("");
  const [cvFile, setCvFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const Spinner = () => (
    <div className="flex items-center justify-center h-[70vh]">
      <div className="w-12 h-12 border-4 border-gray-300 border-t-blue-600 rounded-full animate-spin"></div>
    </div>
  );

  const handleApplySubmit = async () => {
    if (!applyName || !applyEmail || !applyReason || !cvFile) {
      alert("Please fill all fields and upload your CV.");
      return;
    }

    setSubmitting(true);

    const formData = new FormData();
    formData.append("job", id);
    formData.append("name", applyName);
    formData.append("email", applyEmail);
    formData.append("reason", applyReason);
    formData.append("cv", cvFile);

    try {
      await api.post("jobs/job-applications/", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("Application submitted!");
      setOpenApply(false);
    } catch (error) {
      alert("Failed to submit.");
    } finally {
      setSubmitting(false);
    }
  };

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const res = await api.get(`/jobs/${id}/`);
        setJob(res.data);
      } catch (err) {}
      setLoading(false);
    };
    fetchJob();
  }, [id]);

  if (loading) return <Spinner />;
  if (!job) return <p className="text-center mt-10">Job not found</p>;

  return (
    <div>
      <Helmet>
        <title>NextStep | {job.title}</title>
      </Helmet>

      <div className="bg-gradient-to-r from-blue-700 to-blue-900 flex items-center justify-center py-24 mt-10 rounded-2xl shadow-xl">
        <h1 className="text-white font-extrabold text-5xl tracking-wide drop-shadow-lg">
          {job.title}
        </h1>
      </div>

      <div className="max-w-6xl mx-auto mt-12 px-5">

        <div className="flex flex-col lg:flex-row gap-10">

          <div className="lg:w-1/3 flex justify-center">
            <img
              src={job.image_url || "/default-job.png"}
              alt={job.title}
              className="rounded-2xl w-full shadow-lg object-cover hover:shadow-2xl transition-all duration-300"
            />
          </div>

          <div className="lg:w-2/3 bg-white p-10 rounded-2xl shadow-xl border border-gray-200">
            <h1 className="font-bold text-4xl text-gray-900 mb-2">{job.title}</h1>
            <p className="text-gray-500 text-lg mb-5">{job.company}</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700 text-lg mt-6">
              <p><span className="font-semibold">Location:</span> {job.location}</p>
              <p><span className="font-semibold">Salary:</span> {job.salary || "Negotiable"}</p>
              <p><span className="font-semibold">Job Type:</span> {job.job_type}</p>
              <p><span className="font-semibold">Experience:</span> {job.experience_level}</p>
            </div>

            <div className="flex justify-end mt-10">
              <button
                onClick={() => setOpenApply(true)}
                className="px-7 py-3 bg-blue-700 text-white text-lg rounded-xl hover:bg-blue-900 transition-all duration-300 shadow-lg"
              >
                Apply Now
              </button>
            </div>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-10">

          <div className="lg:col-span-2 bg-white p-10 rounded-2xl shadow-xl border border-gray-200">
            <h2 className="font-bold text-2xl mb-5">Job Description</h2>
            <p className="text-gray-700 leading-relaxed">{job.description}</p>

            <h2 className="font-bold text-2xl mt-10 mb-5">Professional Skills</h2>
            <ul className="space-y-3">
              {job.required_skills?.map((skill, index) => (
                <li key={index} className="flex items-center gap-3 text-gray-700">
                  <div className="w-3 h-3 rounded-full bg-blue-700"></div>
                  {skill}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <JobFilterSidebar job={job} />
          </div>
        </div>

        {openApply && (
          <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
            <div className="bg-white p-8 rounded-2xl w-full max-w-lg shadow-2xl">

              <h2 className="text-2xl font-bold mb-4">Apply for {job.title}</h2>

              <input
                type="text"
                placeholder="Your Name"
                className="w-full border p-3 rounded-xl mb-4"
                value={applyName}
                onChange={(e) => setApplyName(e.target.value)}
              />

              <input
                type="email"
                placeholder="Email"
                className="w-full border p-3 rounded-xl mb-4"
                value={applyEmail}
                onChange={(e) => setApplyEmail(e.target.value)}
              />

              <textarea
                rows="4"
                placeholder="Why are you interested?"
                className="w-full border p-3 rounded-xl mb-4"
                value={applyReason}
                onChange={(e) => setApplyReason(e.target.value)}
              ></textarea>

              <input
                type="file"
                accept=".pdf,.doc,.docx"
                className="w-full border p-3 rounded-xl mb-4"
                onChange={(e) => setCvFile(e.target.files[0])}
              />

              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setOpenApply(false)}
                  className="px-5 py-2 bg-gray-300 rounded-xl"
                >
                  Cancel
                </button>

                <button
                  onClick={handleApplySubmit}
                  className="px-5 py-2 bg-blue-700 text-white rounded-xl"
                >
                  {submitting ? "Submitting..." : "Submit Application"}
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default JobDetails;
