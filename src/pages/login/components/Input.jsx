const Input = ({img, alt, placeholder, type, name}) => {
  return (
    <div className='relative'>
        <img className='absolute bottom-[9px]' src={img} alt={alt} />
        <input className='h-[51px] bg-gray w-full rounded-[10px] pl-[40px]' placeholder={placeholder} type={type} name={name} id={name} />
    </div>
  )
}

export default Input
