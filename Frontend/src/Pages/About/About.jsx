import React from "react";
import { Helmet } from "react-helmet";
import AboutSection from "./AboutSection";
import ExtraAbout from "./ExtraAbout";
import FAQ from "../../Components/Home/FAQ";

const About = () => {
  return (
    <div className="bg-gray-50 dark:bg-gray-900">
      <Helmet>
        <title>NextStep | About</title>
      </Helmet>

      {/* Hero & About Info */}
      <AboutSection />

      {/* How It Works */}
      <ExtraAbout />

      {/* FAQ Section */}
      <FAQ />
    </div>
  );
};

export default About;
