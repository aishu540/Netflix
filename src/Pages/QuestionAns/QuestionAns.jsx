// QuestionAns.jsx
import React from "react";
import { faq } from "../../utils/faq";
import Faq from "../../Components/FAQ/Faq";
import "./QuestionAns.scss"
import CreateAccount from "../../Components/CreateAccount/CreateAccount";
import "../../styles/global.scss"
const QuestionAns = () => {
  return (
    <div className="faq-card-container page-container">
    <h1 className="sub-title">Frequently Asked Questions</h1>

    <div className="faq-cards">
      {faq.map((item) => (
        <Faq   question={item.question} answer={item.answer} key={item.id} />
      ))}
      </div>
      <CreateAccount id="form-container-two"/>
    </div>
  );
};

export default QuestionAns;
