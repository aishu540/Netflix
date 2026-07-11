import React from 'react'
import "./Reasons.scss"
const Reasons = ({
    id,
    heading,
    description,
    icon,
    alt,
    ...props
}) => {
  return (
    <div className='reason_card'>
      
      <div className='reason_card_content'>
      <h1>{heading}</h1>
      <p>{description}</p>
      
      <img id={id} src={icon} {...props} className='reason_card_image'  alt={alt}/>
      </div>
    </div>
  )
}

export default Reasons