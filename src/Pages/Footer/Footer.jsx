import React from 'react'
import { footer } from '../../utils/footer'
import SelectComponent from '../../Components/ui/Select/Select'
import "../../styles/global.scss"
import "./Footer.scss"
import Buttons from '../../Components/ui/Button/Button'

const Footer = () => {
  return (
    <div className='footer-container page-container'>
        <p>Questions? Call <a href=''> 000-800-919-1743</a></p>
        <div className='footer-section'>
        {
          footer.map((item)=>{
            return <a href='' key={item.id}>{item.section}</a>
          })
        }
        </div>
        <SelectComponent className='select-language-two'/>
        <p>Netflix India</p>
        <p>This page is protected by Google reCAPTCHA to ensure you're not a bot.</p>
        
    </div>
  )
}

export default Footer