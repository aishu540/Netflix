import React from "react";


const Buttons = ({type,  children,onClick, className, ...props}) => {
  return (
    <button className={className} onClick={onClick} type={type}  {...props}>
      {children}
    </button>
  );
};

export default Buttons;
