import React from 'react'

const Input = ({type, name, placeholder}) => {
  return (
    <input className='outline-none border-b-gray border-b-2 w-full focus:border-b-blue' type={type} name={name} id={name}  placeholder={placeholder}/>
  )
}

export default Input
