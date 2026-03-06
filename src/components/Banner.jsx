import React from 'react'
import BannerImg from '../assets/banner.jpg'

function Banner() {
  return (
    <div className='h-[20vh] md:h-[80vh] bg-cover bg-center w-full flex items-end' style={{backgroundImage:`url(${BannerImg})`}}>
        <div className='text-white text-xl  text-center bg-blue-900/70 w-full p-1'>Avengers Endgame</div> 
        </div>
  )
}

export default Banner