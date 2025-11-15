import { useContext, useState, useEffect } from "react";
import api from "../apis/axios";
import { UserContext } from "../../context/UserContext";
import ExtractCVModal from "./ExtractCVModal";
import { NavLink, useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  const { user, updateUser, logout, loading: contextLoading } =
    useContext(UserContext);

  const [showUpdate, setShowUpdate] = useState(false);
  const [showExtract, setShowExtract] = useState(false);
  const [activeTab, setActiveTab] = useState("resource");
  const [message, setMessage] = useState("");

  const [relatedJobs, setRelatedJobs] = useState([]);
  const [aiMatchedJobs, setAiMatchedJobs] = useState([]);

  const [resourceData, setResourceData] = useState({
    title: "",
    platform: "",
    url: "",
    skills: "",
    cost: "Free",
    image_url: "",
  });

  const [jobData, setJobData] = useState({
    title: "",
    description: "",
    company: "",
    location: "",
    required_skills: "",
    experience_level: "Fresher",
    job_type: "Full-time",
    image_url: "",
  });

  const BASE_URL =
    import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";

  // ------------------- Loading States -------------------
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [loadingRelatedJobs, setLoadingRelatedJobs] = useState(true);
  const [loadingAiJobs, setLoadingAiJobs] = useState(true);

  const [profileFetched, setProfileFetched] = useState(false);

  // ------------------- Fetch Candidate Profile -------------------
  useEffect(() => {
    if (!user) return;

    if (user.user_type === "candidate" && !profileFetched) {
      const fetchProfile = async () => {
        try {
          const token = localStorage.getItem("access");
          const res = await api.get("/accounts/profile/", {
            headers: { Authorization: `Bearer ${token}` },
          });
          updateUser(res.data);
          setProfileFetched(true);
        } catch (err) {
          console.error(err);
        } finally {
          setLoadingProfile(false);
        }
      };
      fetchProfile();
    } else {
      setLoadingProfile(false);
    }
  }, [user, profileFetched]);

  // ------------------- Fetch Related Jobs -------------------
  useEffect(() => {
    if (user?.user_type === "candidate") {
      const fetchRelatedJobs = async () => {
        try {
          const token = localStorage.getItem("access");
          const res = await api.get("/jobs/related/", {
            headers: { Authorization: `Bearer ${token}` },
          });
          setRelatedJobs(res.data);
        } catch (err) {
          console.error("Related jobs error:", err);
        } finally {
          setLoadingRelatedJobs(false);
        }
      };
      fetchRelatedJobs();
    } else {
      // Recruiter → reset loading
      setLoadingRelatedJobs(false);
    }
  }, [user]);

  // ------------------- Fetch AI Matched Jobs -------------------
  useEffect(() => {
    if (user?.user_type === "candidate") {
      const fetchAiJobs = async () => {
        try {
          const token = localStorage.getItem("access");
          const res = await api.get("/jobmatch/matches/", {
            headers: { Authorization: `Bearer ${token}` },
          });
          setAiMatchedJobs(res.data);
        } catch (err) {
          console.error("AI jobs error:", err);
        } finally {
          setLoadingAiJobs(false);
        }
      };
      fetchAiJobs();
    } else {
      setLoadingAiJobs(false);
    }
  }, [user]);

  // ------------------- Combined Loading -------------------
  const isLoading =
    loadingProfile || loadingRelatedJobs || loadingAiJobs || contextLoading;

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="loader ease-linear rounded-full border-8 border-t-8 border-gray-200 h-24 w-24"></div>
      </div>
    );
  }

  if (!user)
    return <p className="text-center mt-10">Please log in to continue.</p>;

  const profile = user?.user_profile || {};
  const profileImageUrl = profile?.profile_image
    ? profile.profile_image.startsWith("http")
      ? profile.profile_image
      : `${BASE_URL}${profile.profile_image}`
    : "/default-avatar.png";

  // ------------------- Update Modal -------------------
 function UpdateProfile({ onClose }) {
  const [formData, setFormData] = useState({
    full_name: profile.full_name || user.full_name || "",
    bio: profile.bio || "",
    skills: Array.isArray(profile.skills) ? profile.skills.join(", ") : "",
    preferred_career_track: profile.preferred_career_track || "",
    education_level: profile.education_level || "",
    experience_level: profile.experience_level || "",
    profile_image: null,
    cv_file: null,
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files?.length > 0) {
      setFormData({ ...formData, [name]: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const token = localStorage.getItem("access");
    const data = new FormData();

    for (let key in formData) {
      if (formData[key] !== null && formData[key] !== "") {
        if (key === "skills") {
          const arr = formData.skills.split(",").map((s) => s.trim());
          data.append(key, JSON.stringify(arr));
        } else {
          data.append(key, formData[key]);
        }
      }
    }

    try {
      const res = await api.patch("/accounts/profile-update/", data, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      updateUser(res.data);
      onClose();
    } catch (err) {
      console.error("Update failed:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white w-full max-w-6xl rounded-2xl shadow-xl relative overflow-hidden">
        
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 text-xl"
        >
          ✕
        </button>

        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-center p-5">
          <h1 className="text-2xl font-bold">Update Your Profile</h1>
        </div>

        <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4">

          <input
            type="text"
            name="full_name"
            placeholder="Full Name"
            value={formData.full_name}
            onChange={handleChange}
            className="px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
            required
          />

          <textarea
            name="bio"
            placeholder="Bio"
            rows="3"
            value={formData.bio}
            onChange={handleChange}
            className="px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
          ></textarea>

          <input
            type="text"
            name="skills"
            placeholder="Skills (comma separated)"
            value={formData.skills}
            onChange={handleChange}
            className="px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
          />

          <select
            name="preferred_career_track"
            value={formData.preferred_career_track}
            onChange={handleChange}
            className="px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select Career Track</option>
            <option value="Web Development">Web Development</option>
            <option value="Data">Data</option>
            <option value="Design">Design</option>
          </select>

          <select
            name="education_level"
            value={formData.education_level}
            onChange={handleChange}
            className="px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select Education Level</option>
            <option value="High School">High School</option>
            <option value="Undergraduate">Undergraduate</option>
            <option value="Graduate">Graduate</option>
          </select>

          <select
            name="experience_level"
            value={formData.experience_level}
            onChange={handleChange}
            className="px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="Fresher">Fresher</option>
            <option value="Junior">Junior</option>
            <option value="Mid">Mid</option>
          </select>

          <div className="flex flex-col gap-1">
            <label className="text-gray-700 font-medium">Profile Image (PNG, JPG)</label>
            <label className="w-full px-4 py-3 border border-dashed rounded-lg bg-gray-50 text-center cursor-pointer hover:bg-gray-100">
              <span className="text-sm text-gray-500">Click to upload</span>
              <input
                type="file"
                name="profile_image"
                accept="image/png, image/jpeg"
                className="hidden"
                onChange={handleChange}
              />
            </label>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-gray-700 font-medium">Upload CV (PDF Only)</label>
            <label className="w-full px-4 py-3 border border-dashed rounded-lg bg-gray-50 text-center cursor-pointer hover:bg-gray-100">
              <span className="text-sm text-gray-500">Click to upload your CV</span>
              <input
                type="file"
                name="cv_file"
                accept="application/pdf"
                className="hidden"
                onChange={handleChange}
              />
            </label>
          </div>

          <button
            type="submit"
            className="px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-lg"
          >
            {loading ? "Updating..." : "Update Profile"}
          </button>
        </form>
      </div>
    </div>
  );
}


  // ------------------- Render Dashboard -------------------
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10 px-4">
      {/* Profile Card */}
      <div className="bg-white w-full max-w-6xl p-6 rounded-2xl shadow flex flex-col justify-between gap-6 mt-15">
        <div className="flex items-start gap-4 flex-col md:flex-row">
          <img
            src={profileImageUrl}
            className="w-24 h-24 rounded-full object-cover border"
          />
          <div>
            <h2 className="text-2xl uppercase font-bold">
              {profile.full_name || user.full_name}
            </h2>
            <p className="w-[70%]">{profile.bio || "No bio provided"}</p>
            <p className="uppercase">USER TYPE: {user.user_type}</p>
            <p className="text-sm text-gray-700 uppercase">
              Skills:{" "}
              {Array.isArray(profile.skills)
                ? profile.skills.join(", ")
                : "None"}
            </p>
          </div>
        </div>

        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => setShowUpdate(true)}
            className="px-5 py-2 bg-blue-600 text-white rounded-lg"
          >
            Update Profile
          </button>
          <button
            onClick={() => setShowExtract(true)}
            className="px-5 py-2 bg-purple-600 text-white rounded-lg"
          >
            Analyze CV
          </button>
          <NavLink to='/dashboard/cv-generator' className='px-5 py-2 bg-blue-600 text-white rounded-lg'>Create Cv</NavLink>

          <button
            onClick={() => {
              logout();
              window.location.href = "/auth";
            }}
            className="px-5 py-2 bg-red-600 text-white rounded-lg"
          >
            Logout
          </button>

          <NavLink
            to="/roadmap"
            className="px-5 py-2 bg-purple-600 text-white rounded-lg"
          >
            Create Roadmap
          </NavLink>
        </div>
      </div>

      {/* Recruiter Tools */}
      {user.user_type === "recruiter" && (
        <div className="bg-white w-full max-w-3xl p-6 mt-8 rounded-2xl shadow">
          <div className="flex gap-4 mb-4 border-b pb-2">
            <button
              className={`px-4 py-2 ${
                activeTab === "resource"
                  ? "text-blue-600 border-b-2 border-blue-600"
                  : "text-gray-500"
              }`}
              onClick={() => setActiveTab("resource")}
            >
              Share Resource
            </button>
            <button
              className={`px-4 py-2 ${
                activeTab === "job"
                  ? "text-blue-600 border-b-2 border-blue-600"
                  : "text-gray-500"
              }`}
              onClick={() => setActiveTab("job")}
            >
              Post Job
            </button>
<button
  onClick={() => navigate("/dashboard/recruiter/applied/")}
  className="px-4 py-2 bg-blue-600 text-white rounded-lg"
>
  Applied Candidates
</button>




          </div>

          {activeTab === "resource" ? (
            <ResourceForm
              resourceData={resourceData}
              setResourceData={setResourceData}
              setMessage={setMessage}
            />
          ) : (
            <JobForm
              jobData={jobData}
              setJobData={setJobData}
              setMessage={setMessage}
            />
          )}
        </div>
      )}

      {/* Candidate: AI Matched Jobs */}
      {user.user_type === "candidate" && (
        <div className="w-full max-w-6xl mt-10">
          <h2 className="text-xl font-bold mb-4">Best Jobs for you</h2>

          {aiMatchedJobs.length === 0 ? (
            <p className="text-gray-500">
              No AI matched jobs found based on your profile.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {aiMatchedJobs.map((job) => (
                <div
                  key={job.job_id}
                  className="bg-white p-4 rounded-xl shadow flex flex-col gap-2"
                >
                  <h3 className="font-bold text-lg">{job.title}</h3>
                  <p className="text-gray-600">{job.company}</p>
                  <p className="text-sm text-gray-500">
                    Matched Skills: {job.matched_skills.join(", ")}
                  </p>
                  <p className="text-sm text-gray-500">
                    Missing Skills: {job.missing_skills.join(", ")}
                  </p>

                  <div className="w-full bg-gray-200 h-3 rounded-full overflow-hidden mt-2">
                    <div
                      className="bg-[#0a65cc] h-3 rounded-full"
                      style={{ width: `${job.match_percentage}%` }}
                    ></div>
                  </div>

                  <p className="text-sm text-gray-600 mt-1">
                    Match: {job.match_percentage}%
                  </p>

                  <div>
                    <NavLink className="bg-[#0a65cc] text-white py-2 px-4 rounded-md hover:bg-[#0851a5]">
                      Job details
                    </NavLink>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Modals */}
      {showUpdate && <UpdateProfile onClose={() => setShowUpdate(false)} />}
      {showExtract && (
        <ExtractCVModal user={user} onClose={() => setShowExtract(false)} />
      )}

      {message && (
        <p className="mt-4 text-center text-sm text-gray-700">{message}</p>
      )}
    </div>
  );
}

// ------------------- JobForm Component -------------------
function JobForm({ jobData, setJobData, setMessage }) {
  const handleJobChange = (e) =>
    setJobData({ ...jobData, [e.target.name]: e.target.value });

  const handleJobSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("access");

      const skillsArray = jobData.required_skills
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);

      await api.post(
        "/jobs/create/",
        { ...jobData, required_skills: skillsArray },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setMessage("✅ Job posted!");
      setJobData({
        title: "",
        description: "",
        company: "",
        location: "",
        required_skills: "",
        experience_level: "Fresher",
        job_type: "Full-time",
        image_url: "",
      });
    } catch (err) {
      console.error(err);
      setMessage("❌ Job post failed");
    }
  };

  return (
    <form onSubmit={handleJobSubmit} className="flex flex-col gap-3">
      <input
        name="title"
        placeholder="Job Title"
        className="p-3 border rounded-lg"
        value={jobData.title}
        onChange={handleJobChange}
        required
      />
      <textarea
        name="description"
        placeholder="Job Description"
        className="p-3 border rounded-lg"
        value={jobData.description}
        onChange={handleJobChange}
        required
      />
      <input
        name="company"
        placeholder="Company"
        className="p-3 border rounded-lg"
        value={jobData.company}
        onChange={handleJobChange}
      />
      <input
        name="location"
        placeholder="Location"
        className="p-3 border rounded-lg"
        value={jobData.location}
        onChange={handleJobChange}
      />
      <input
        name="required_skills"
        placeholder="Required Skills (comma-separated)"
        className="p-3 border rounded-lg"
        value={jobData.required_skills}
        onChange={handleJobChange}
      />
      <select
        name="experience_level"
        className="p-3 border rounded-lg"
        value={jobData.experience_level}
        onChange={handleJobChange}
      >
        <option value="Fresher">Fresher</option>
        <option value="Junior">Junior</option>
        <option value="Mid">Mid</option>
      </select>
      <select
        name="job_type"
        className="p-3 border rounded-lg"
        value={jobData.job_type}
        onChange={handleJobChange}
      >
        <option value="Internship">Internship</option>
        <option value="Part-time">Part-time</option>
        <option value="Full-time">Full-time</option>
        <option value="Freelance">Freelance</option>
      </select>
      <input
        name="image_url"
        placeholder="Image URL"
        className="p-3 border rounded-lg"
        value={jobData.image_url}
        onChange={handleJobChange}
      />
      <button className="p-3 bg-[#9810fa] text-white rounded-lg">Post Job</button>
    </form>
  );
}

// ------------------- ResourceForm Component -------------------
function ResourceForm({ resourceData, setResourceData, setMessage }) {
  const handleResourceChange = (e) =>
    setResourceData({ ...resourceData, [e.target.name]: e.target.value });

  const handleResourceSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("access");

      const skillsArray = resourceData.skills
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);

      await api.post(
        "/resources/create/",
        { ...resourceData, skills: skillsArray },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setMessage("✅ Resource posted!");
      setResourceData({
        title: "",
        platform: "",
        url: "",
        skills: "",
        cost: "Free",
        image_url: "",
      });
    } catch (err) {
      console.error(err);
      setMessage("❌ Resource post failed");
    }
  };

  return (
    <form onSubmit={handleResourceSubmit} className="flex flex-col gap-3">
      <input
        name="title"
        placeholder="Resource Title"
        className="p-3 border rounded-lg"
        value={resourceData.title}
        onChange={handleResourceChange}
        required
      />
      <input
        name="platform"
        placeholder="Platform (e.g. YouTube, Medium)"
        className="p-3 border rounded-lg"
        value={resourceData.platform}
        onChange={handleResourceChange}
      />
      <input
        name="url"
        placeholder="Resource URL"
        className="p-3 border rounded-lg"
        value={resourceData.url}
        onChange={handleResourceChange}
      />
      <input
        name="skills"
        placeholder="Skills (comma-separated)"
        className="p-3 border rounded-lg"
        value={resourceData.skills}
        onChange={handleResourceChange}
      />
      <select
        name="cost"
        value={resourceData.cost}
        onChange={handleResourceChange}
        className="p-3 border rounded-lg"
      >
        <option value="Free">Free</option>
        <option value="Paid">Paid</option>
      </select>
      <input
        name="image_url"
        placeholder="Image URL"
        className="p-3 border rounded-lg"
        value={resourceData.image_url}
        onChange={handleResourceChange}
      />
      <button className="p-3 bg-[#9810fa] text-white rounded-lg">
        Share Resource
      </button>
    </form>
  );
}
