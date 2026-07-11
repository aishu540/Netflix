import React from 'react'

const FormInput = ({
    type,
    value,
    name,
    placeholder,
    className,
    ...props
}
) => {
  return (
    <input type={type} name={name} value={value} placeholder={placeholder} className={className} {...props} />
  )
}

export default FormInput