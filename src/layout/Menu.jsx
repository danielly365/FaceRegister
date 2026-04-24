import React from 'react'
import { NavLink } from 'react-router-dom'

const Menu = () => {
  return (
    <>
      <div className='fixed bottom-0 w-full lg:w-[205px] lg:h-[100dvh] bg-blue'>
        <div className='h-[63px] lg:h-[350px] flex flex-row lg:flex-col justify-between lg:justify-evenly items-center lg:items-start px-[30px] lg:pt-[30px]'>
          <NavLink className='nav-link lg:w-full' to='/register'>
            <div className='border-svg lg:flex lg:gap-[10px] lg:items-center hover:lg:pl-[5px] lg:duration-250 ease-in-out'>
              <svg className='w-[34px] lg:w-[26px] h-[34px] lg:h-[26px]' viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="34" height="34"/>
                <path d="M22.6667 5.66665H25.5C26.2515 5.66665 26.9721 5.96516 27.5035 6.49651C28.0348 7.02786 28.3334 7.74853 28.3334 8.49998V28.3333C28.3334 29.0848 28.0348 29.8054 27.5035 30.3368C26.9721 30.8681 26.2515 31.1666 25.5 31.1666H8.50002C7.74857 31.1666 7.0279 30.8681 6.49655 30.3368C5.9652 29.8054 5.66669 29.0848 5.66669 28.3333V8.49998C5.66669 7.74853 5.9652 7.02786 6.49655 6.49651C7.0279 5.96516 7.74857 5.66665 8.50002 5.66665H11.3334M12.75 2.83331H21.25C22.0324 2.83331 22.6667 3.46758 22.6667 4.24998V7.08331C22.6667 7.86572 22.0324 8.49998 21.25 8.49998H12.75C11.9676 8.49998 11.3334 7.86572 11.3334 7.08331V4.24998C11.3334 3.46758 11.9676 2.83331 12.75 2.83331Z" stroke="#D9D9D9" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <p className='hidden lg:block text-[20px] text-white font-regular'>Registro</p>
            </div>
            <div className='hidden lg:block bg-white h-[3px] w-full mt-[7px]'></div>
          </NavLink>
          <NavLink className='nav-link lg:w-full' to='/camera'>
            <div className='border-svg lg:flex lg:gap-[10px] lg:items-center hover:lg:pl-[5px] lg:duration-250 ease-in-out'>
              <svg className='w-[34px] lg:w-[26px] h-[34px] lg:h-[26px]' viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg">
                <g clip-path="url(#clip0_8_65)">
                <path d="M32.5834 26.9167C32.5834 27.6681 32.2848 28.3888 31.7535 28.9201C31.2221 29.4515 30.5015 29.75 29.75 29.75H4.25002C3.49857 29.75 2.7779 29.4515 2.24655 28.9201C1.7152 28.3888 1.41669 27.6681 1.41669 26.9167V11.3333C1.41669 10.5819 1.7152 9.86122 2.24655 9.32986C2.7779 8.79851 3.49857 8.5 4.25002 8.5H9.91669L12.75 4.25H21.25L24.0834 8.5H29.75C30.5015 8.5 31.2221 8.79851 31.7535 9.32986C32.2848 9.86122 32.5834 10.5819 32.5834 11.3333V26.9167Z" stroke="white" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M17 24.0833C20.1296 24.0833 22.6667 21.5463 22.6667 18.4167C22.6667 15.2871 20.1296 12.75 17 12.75C13.8704 12.75 11.3334 15.2871 11.3334 18.4167C11.3334 21.5463 13.8704 24.0833 17 24.0833Z" stroke="white" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
                </g>
                <defs>
                <clipPath id="clip0_8_65">
                <rect width="34" height="34" fill="white"/>
                </clipPath>
                </defs>
              </svg>
              <p className='hidden lg:block text-[20px] text-white font-regular'>Facial</p>
            </div>
            <div className='hidden lg:block bg-white h-[3px] w-full mt-[7px]'></div>
          </NavLink>
          <NavLink className='nav-link lg:w-full' to='/lister'>
            <div className='border-svg lg:flex lg:gap-[10px] lg:items-center hover:lg:pl-[5px] lg:duration-250 ease-in-out'>
              <svg className='w-[34px] lg:w-[26px] h-[34px] lg:h-[26px]' viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M29.75 14.1667H4.25M29.75 8.5H4.25M29.75 19.8333H4.25M29.75 25.5H4.25" stroke="white" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <p className='hidden lg:block text-[20px] text-white font-regular'>Lista</p>
            </div>
            <div className='hidden lg:block bg-white h-[3px] w-full mt-[7px]'></div>
          </NavLink>
        </div>
      </div>
    </>
  )
}

export default Menu
