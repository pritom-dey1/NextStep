import React from "react";

const AboutSection = () => {
  return (
    <div>
      {/* Hero Section */}
      <div className="h-60 md:h-80 bg-gradient-to-r from-blue-600 to-indigo-600 flex items-center justify-center">
        <h1 className="text-white font-extrabold text-4xl md:text-5xl text-center">
          About Us
        </h1>
      </div>

      {/* Mission & Intro */}
      <div className="flex flex-col md:flex-row items-center bg-white dark:bg-gray-800 shadow-lg rounded-xl p-8 md:p-12 gap-8 md:gap-12 max-w-6xl mx-auto -mt-16 z-10 relative">
        <div className="md:w-1/2">
          <h3 className="font-extrabold text-3xl text-gray-900 dark:text-white mb-4">
            Unlock Your Potential and Shape Your Future
          </h3>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg">
            We empower students and young professionals to explore career paths,
            gain practical skills, and access opportunities that inspire growth
            and success. Every step you take with knowledge and experience brings
            you closer to achieving your dreams.
          </p>
        </div>
        <div className="md:w-1/2">
          <img
            src='https://media.istockphoto.com/id/1575126031/photo/mid-aged-business-man-working-on-laptop-computer-in-office-writing-notes.jpg?s=612x612&w=0&k=20&c=kZVrVy-EV86bI26rb7bn8MRNkYtdP0uO08Ofe_GuoOg='
            alt="About NextStep"
            className="rounded-xl w-full shadow-lg"
          />
        </div>
      </div>

      {/* Features Section */}
      <section className="min-h-screen px-6 py-16 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-blue-700 mb-6">
            About NextStep
          </h1>
          <p className="text-gray-700 dark:text-gray-300 text-lg md:text-xl mb-12 max-w-3xl mx-auto">
            Guiding students and young professionals to explore career paths,
            build essential skills, and access meaningful opportunities that
            shape a successful future.
          </p>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6 hover:shadow-2xl transition">
              <h2 className="text-2xl font-semibold text-blue-700 mb-2">Our Mission</h2>
              <p className="text-gray-700 dark:text-gray-300">
                NextStep is committed to helping students and fresh graduates
                identify relevant job opportunities, plan their learning journey,
                and build skills aligned with SDG 8 — promoting decent work and
                economic growth for all.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6 hover:shadow-2xl transition">
              <h2 className="text-2xl font-semibold text-blue-700 mb-2">What We Offer</h2>
              <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-2">
                Personalized career roadmap and skills tracker
                Access to entry-level jobs and internships
                Curated learning resources and courses
                Simple dashboard to track progress
                Rule-based recommendations matching skills
              </ul>
            </div>

            <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6 hover:shadow-2xl transition">
              <h2 className="text-2xl font-semibold text-blue-700 mb-2">Benefits</h2>
              <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-2">
                Save time finding jobs aligned with your skills
                Discover learning resources to upskill efficiently
                Understand career paths and growth opportunitie
                Interactive and easy-to-use interface
              </ul>
            </div>

            <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6 hover:shadow-2xl transition">
              <h2 className="text-2xl font-semibold text-blue-700 mb-2">Future Vision</h2>
              <p className="text-gray-700 dark:text-gray-300">
                NextStep will integrate AI-powered recommendations to provide smarter
                job and learning matches, helping youth make informed career
                decisions confidently.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutSection;
