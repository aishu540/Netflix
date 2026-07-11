import React from 'react'
import HeroSection from '../../Components/HeroSection/HeroSection'
import Navbar from '../../Components/Navbar/Navbar'
import "./MainPage.scss"
// import "../../styles/global.scss"

const MainPage = () => {
  return (
    <div  className='main-page'  >
       <div className='overlay'></div>
        <div className="content ">
            <Navbar/>
          
            <HeroSection/>
             
        </div>
    </div>
  )
}

export default MainPage