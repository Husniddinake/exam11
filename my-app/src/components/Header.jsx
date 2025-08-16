import React from 'react'
import { MdAccountCircle } from "react-icons/md";
import { IoIosNotifications } from "react-icons/io";
import { FaSteam } from "react-icons/fa6";
import { IoIosArrowDown } from "react-icons/io";
import { CiSearch } from "react-icons/ci";
import { IoIosSettings } from "react-icons/io";
import bg from '../assets/home_header_bg_night_english 1 (1).svg'



const Header = () => {
    return (
        <header>
            <nav className='flex font-bold items-center justify-evenly text-white bg-[#0f172a] p-5 '>

                <ul className='flex gap-10 items-center'>
                    <li><h1 className='flex gap-3 items-center'><FaSteam size={30} />STEAM</h1></li>
                    <li><a href="#" className='hover:text-[#3b82f6] duration-400'>STORE</a></li>
                    <li><a href="#" className='hover:text-[#3b82f6] duration-400'>COMMUNITY</a></li>
                    <li><a href="#" className='hover:text-[#3b82f6] duration-400'>JUXTOPPOSED</a></li>
                    <li><a href="#" className='hover:text-[#3b82f6] duration-400'>LIBRARY</a></li>
                    <li><a href="#" className='hover:text-[#3b82f6] duration-400'>DOWNLOADS</a></li>
                </ul>

                <div className='flex gap-2  items-center '>
                    <MdAccountCircle size={30} className='rounded-lg bg-gray-800 text-[#76808C]' />
                    <IoIosNotifications size={30} className='rounded-lg bg-gray-800 text-[#76808C]' />
                    <p className='bg-gray-800 rounded-sm'>Juxtopposed <span className='text-[#76808C]'>$5.25</span></p>
                    <a href="#">Help</a>
                    <a href="#" className='flex gap-1 items-center'>View <IoIosArrowDown /></a>
                </div>
            </nav>

            <nav className='flex items-center justify-evenly text-white bg-[#212B45] p-5 '>
                <ul className='flex gap-10'>
                    <li><a href="#" className='hover:bg-[#4B619B] duration-400 p-3 rounded-lg'> Home   </a></li>
                    <li><a href="#" className='hover:bg-[#4B619B] duration-400 p-3 rounded-lg'> Browse   </a></li>
                    <li><a href="#" className='hover:bg-[#4B619B] duration-400 p-3 rounded-lg'> Discover   </a></li>
                    <li><a href="#" className='hover:bg-[#4B619B] duration-400 p-3 rounded-lg'> Points Shop   </a></li>
                    <li><a href="#" className='hover:bg-[#4B619B] duration-400 p-3 rounded-lg'> Curators   </a></li>
                    <li><a href="#" className='hover:bg-[#4B619B] duration-400 p-3 rounded-lg'> Gift Cards   </a></li>
                    <li><a href="#" className='hover:bg-[#4B619B] duration-400 p-3 rounded-lg'> News   </a></li>
                </ul>
                <div className='flex gap-3 items-center'>
                    <input type="text" placeholder='Search ' className='p-2 rounded-lg bg-gray-800 text-white' />
                    <a href="#" className='hover:bg-[#4B619B] duration-400 p-3 rounded-lg'>Wishlist</a>
                    <a href="#" className='hover:bg-[#4B619B] duration-400 p-3 rounded-lg'>Cart</a>
                    <IoIosSettings size={30} className='rounded-lg bg-gray-800 text-[#76808C]' />
                </div>
            </nav>
            <div>
                <img src={bg} alt="" />
            </div>
        </header>
    )
}

export default Header