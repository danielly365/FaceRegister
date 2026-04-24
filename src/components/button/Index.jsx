import React from 'react'

const Index = ({text, className}) => {
  return (
    <button className={`bg-blue text-white w-[179px] h-[34px] rounded-[10px] cursor-pointer ${className}`} type='submit'>{text}</button>
  )
}

export default Index
