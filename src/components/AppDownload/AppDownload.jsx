import React from 'react'
import { assets } from '../../assets/frontend_assets/assets'

function AppDownload() {
  return (
    <div id='appDownload' className=' mt-25 font-medium text-3xl text-center' >
      <p className='max-[750px]:text-lg max-[1050px]:xl' >For better experience Download<br /> Tomato App </p>
      <div className='flex items-center mt-5 gap-3 justify-center w-full' >
        <img className='w-30 max-[1050px]:w-25 max-[750px]:w-20 cursor-pointer hover:scale-110 transition all duration-300' src={assets.play_store} alt="" />
        <img className='w-30 max-[1050px]:w-25 max-[750px]:w-20 cursor-pointer hover:scale-110 transition all duration-300' src={assets.app_store} alt="" />
      </div>
    </div>
  )
}

export default AppDownload
