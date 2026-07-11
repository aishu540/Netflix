import React from "react";

import "./Select.scss"
const SelectComponent = ({
  className="select-language"
}) => {
  return (
   <select className={className} defaultValue="engilsh">
    <option value="english">English</option>
    <option value="hindi">Hindi</option>
   
   </select>
  );
};

export default SelectComponent;
