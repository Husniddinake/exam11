import React from 'react'
import { FcSteam } from "react-icons/fc";

const Footer = () => {
  return (
    <footer className='bg-[#1E2329]'>
      <div className='flex justify-evenly text-white items-center p-4 text-sm'>
        <div className=' text-[#76808C] '>
         <p className='flex text-center'> <FcSteam />STEAM</p>
          <p>© 2023 Valve Corporation. All rights reserve . <br/> All trademarks are property of their respective <br/> owners in the US and other countries. <br/> VAT included in all prices where applicable.</p>
        </div>

        <div>
          <p>ABOUT</p>
          <p>JOBS</p>
          <p>STEAM WORKS</p>
          <p>STEAM DISTRIBIUT</p>
          <p>SUPPORT</p>
        </div>

        <div>
          <p>PRIVARCY POLICY</p>
          <p>LEGAL</p>
          <p>STEAM AGREEMENT</p>
          <p>REFUNDS</p>
          <p>COOKIES</p>
        </div>
      </div>

    </footer>
  )
}

export default Footer 