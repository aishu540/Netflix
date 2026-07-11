// Faq.jsx
import React, { useState } from 'react'
import "./faq.scss"

const Faq = ({ question, answer }) => {
    const [isOpen, setIsOpen] = useState(false)
    return (
        <div className='faq-container'>
            <div className='faqs questions' onClick={() => setIsOpen(!isOpen)}>
                <div>{question}</div>
                <span className="material-symbols-outlined open">
                    {isOpen ? "close" : "add"}
                </span>
            </div>
            {isOpen && (<div className='faqs'>{answer}</div>)}
        </div>
    )
}

export default Faq