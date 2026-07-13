import React from "react";
import "./HeroSection.scss";
import CreateAccount from "../CreateAccount/CreateAccount";
import MovieCard from "../MovieCard/MovieCard";
// import Navbar from '../Navbar/Navbar'
const HeroSection = () => {
  return (
    <div className="hero-section-container">
      {/* My first change in hero section */}
      <div className="hero-section">
        <h1>Unlimited movies, shows, and more</h1>
        <p className="sub-content" id="price">
          Starts at ₹149. Cancel at any time.
        </p>
        <CreateAccount id="form-container" />
      </div>
    </div>
  );
};

export default HeroSection;
