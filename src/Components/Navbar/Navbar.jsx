import React from "react";
import SelectComponent from "../ui/Select/Select";

import "./Navbar.scss"
import Buttons from "../ui/Button/Button";
import HeroSection from "../HeroSection/HeroSection";

const Navbar = () => {
  return (
    

    <div className="navbar-netflix">

      {/* My First Change In Navbar */}
      <img src="src/assets/icons/Netflix.svg" className="netflix-icon"  alt="netflix icon"/>
      <div className="navbar-sub">
        <SelectComponent/>
        <Buttons className="sign-in" >Sign In</Buttons>
        </div>
    </div>
 
  );
};

export default Navbar;
