import React from "react";
import Hero from "../Components/Home/Hero";
import MarqueE from "../Components/Home/Marquee";
import { Helmet } from "react-helmet";
import HomeAbout from "../Components/Home/HomeAbout";
import Topjobs from "../Components/Home/Topjobs";
import FAQ from "../Components/Home/FAQ";

const Home = () => {
  return (
    <div>
      <Helmet>
        <title>NextStep | Home</title>
      </Helmet>
      <Hero></Hero>
      <MarqueE></MarqueE>
      <HomeAbout></HomeAbout>
      <Topjobs></Topjobs>
      <FAQ></FAQ>
    </div>
  );
};

export default Home;