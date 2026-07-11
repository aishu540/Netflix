import "./App.css";
import SelectComponent from "./Components/ui/Select/Select";
import "../src/styles/Common.scss";
import Navbar from "./Components/Navbar/Navbar";
import HeroSection from "./Components/HeroSection/HeroSection";
import MainPage from "./Pages/MainPage/MainPage";
import ContentSection from "./Pages/Content/ContentSection";
import Reasons from "./Components/Reasons/Reasons";
import ReasonsToJoin from "./Pages/ReasonsToJoin/ReasonsToJoin";
import Faq from "./Components/FAQ/Faq";
import QuestionAns from "./Pages/QuestionAns/QuestionAns";
import CreateAccount from "./Components/CreateAccount/CreateAccount";
import Footer from "./Pages/Footer/Footer";


function App() {
  return (
    <>
      <div>
        
       <MainPage/>
      
       <ContentSection/>
        
       <ReasonsToJoin/>
       <QuestionAns />
       <Footer/>
  
      </div>
    </>
  );
}

export default App;
