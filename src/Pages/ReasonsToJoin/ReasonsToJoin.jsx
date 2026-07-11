import React from 'react'
import { feature } from '../../utils/feature'
import  Reasons from '../../Components/Reasons/Reasons'
import "./ReasonsToJoin.scss"
import "../../styles/global.scss"
const ReasonsToJoin = () => {

  return (
    <div className='reasons-container page-container'>
      <h1 className='sub-title'>More reasons to join</h1>
     <div className='reason-cards'>
       {
      
        feature.map((reason)=>{
             return <Reasons 
             
             heading={reason.heading}
             description={reason.description}
             icon={reason.icon}
             key={reason.id}
             alt={reason.title}
                             
             />
        })
       }
       </div>
       
    </div>
  )
}

export default ReasonsToJoin