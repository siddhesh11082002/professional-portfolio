import React from 'react'
import 'remixicon/fonts/remixicon.css'
import LogoIcon from './icons/LogoIcon'

const Header = () => {
  return (
    <div className='fixed w-full flex items-center justify-end z-10 p-20'>
      <button className='bg-black text-white text-xl border-4 px-6 py-1 rounded-full hover:bg-gray-800'>hire me</button>
      <LogoIcon
        className="ml-3 w-10 h-10 transition-transform duration-700 ease-in-out hover:rotate-90"
      />
    </div>
  )
}

export default Header