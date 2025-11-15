import { createBrowserRouter } from "react-router-dom";
import Main from "../Layout/Main";
import Home from "../Pages/Home";
import AuthLayout from "../Layout/AuthLayout";
import Register from "../Pages/Register";
import VerifyOTP from "../Pages/VerifyOTP";
import Login from "../Pages/Login";
import DashboardLayout from "../Layout/DashboardLayout";
import Dashboard from "../Pages/Dashboard";
import Jobs from "../Pages/Jobs";
import Resources from "../Pages/Resources";
import About from "../Pages/About/About";
import RoadmapGenerator from "../Pages/RoadmapGenerator";
import JobDetails from "../Pages/JobDetails";
import AppliedCandidates from "../Components/AppliedCandidates";
import CVGenerator from "../Components/CVGenerator";



export const router = createBrowserRouter([
  {
    path: "/",
    element: <Main />,
    children: [
      { path: "/", element: <Home /> },
      { path: "jobs/:id", element: <JobDetails /> },
      { path: "about", element: <About /> },
      { path: "jobs", element: <Jobs /> },
      { path: "resources", element: <Resources /> },
      { path: "roadmap", element: <RoadmapGenerator /> },

      {
        path: "auth",
        element: <AuthLayout />,
        children: [
          { index: true, element: <Login /> },
          { path: "verify-otp", element: <VerifyOTP /> },
          { path: "register", element: <Register /> },
        ],
      },

      {
        path: "dashboard",
        element: <DashboardLayout />,
        children: [
          { index: true, element: <Dashboard /> },
          {
            path: "recruiter/applied",
            element: <AppliedCandidates></AppliedCandidates>
          },
          {
            path : 'cv-generator',
            element : <CVGenerator></CVGenerator>
          }
        ],
      },

    ],
  },
]);
