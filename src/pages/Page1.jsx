import React from 'react'
import TiltText from '../components/TiltText'
import Page1Bottom from '../components/Page1Bottom' 

const Page1 = () => {
  return (
    <div className='h-screen p-7 bg-white' >
        <div className='shadow-xl shadow-gray-700 h-full w-full bg-cover rounded-[50px] bg-[url("./assets/my-image-bg.png")]' >

        <img
          className="mt-16 h-16 w-16 ml-8 rounded-full object-cover"
          src="./src/assets/logo-image.png"
          alt="logo"
        />
        <TiltText/>
        <Page1Bottom/>
        </div>
    </div>
  )
}

export default Page1