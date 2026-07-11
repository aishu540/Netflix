import { Form } from "antd";
import React from "react";
import FormInput from "../ui/FormComponents/FormInput";
import Buttons from "../ui/Button/Button";
import "./CreateAccount.scss";
// this is my first commit

const CreateAccount = ({
  id="form-container"
 
}) => {
  return (
    <div className="create-account">
      <p  className='sub-content' >
        Ready to watch? Enter your email to create or restart your membership.
      </p>
      <form id={id}>
        <FormInput
          type="email"
          required
          placeholder="Email Address"
          className="email-input"
        />
        <Buttons className="Get-Started">
          Get Started
          <span className="material-symbols-outlined">chevron_right</span>
        </Buttons>
      </form>
    
    </div>
  );
};

export default CreateAccount;
