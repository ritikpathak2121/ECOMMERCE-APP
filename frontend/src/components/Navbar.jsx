import React, { useContext, useState } from 'react'
import { assets } from '../assets/assets'
import { Link, NavLink } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext';


export default function Navbar() {
    const [visible, setVisible] = useState(false);
    const {setShowSearch, getCartCount} = useContext(ShopContext);
    const {token, setToken, navigate, backendURL} = useContext(ShopContext);
    
    const logOut = async () =>{
        navigate("/login")
        localStorage.setItem('token', '')
        setToken('')
        setCartItems('')
    }

  return (
    <div className='flex items-center justify-between py-5 font-medium'>
      <Link to='/'><img src={assets.logo} className='w-36 cursor-pointer' alt="" /></Link>

      <ul className='hidden sm:flex gap-5 text-sm text-gray-700'>
        <NavLink to='/' className='flex flex-col items-center gap-1'>
            <p>HOME</p>
            <hr className={ 'w-2/4 border-none h-[1.5px] bg-gray-700 hidden'}></hr>
        </NavLink>
        <NavLink to='/collection' className='flex flex-col items-center gap-1'>
            <p>COLLECTION</p>
            <hr className={ 'w-2/4 border-none h-[1.5px] bg-gray-700 hidden'}></hr>
        </NavLink>
        <NavLink to='/about' className='flex flex-col items-center gap-1'>
            <p>ABOUT</p>
            <hr className={ 'w-2/4 border-none h-[1.5px] bg-gray-700 hidden'}></hr>
        </NavLink>
        <NavLink to='/contact' className='flex flex-col items-center gap-1'>
            <p>CONTACT</p>
            <hr className={ 'w-2/4 border-none h-[1.5px] bg-gray-700 hidden'}></hr>
        </NavLink>
      </ul>

      <div className='flex items-center gap-6'>
        <img onClick={()=> setShowSearch(true)} src={assets.search_icon} className='w-5 cursor-pointer' alt="" />
        <div className='group relative'>
            <img onClick={()=> token ? null : navigate('/login')} src={assets.profile_icon} className='w-5 cursor-pointer' alt="" />
           {/* Dropdown menu */}
           {token &&
            <div className='group-hover:block hidden absolute dropdown-menu right-0 pt-4'>
                <div className='flex flex-col gap-3 w-36 py-3 px-5 bg-slate-100 text-gray-500 rounded'>
                    <p onClick={()=> navigate('/profile')} className='cursor-pointer hover:text-black'>My Profile</p>
                    <p onClick={()=> navigate('/orders')} className='cursor-pointer hover:text-black'>Order</p>
                    <p onClick={()=> logOut()} className='cursor-pointer hover:text-black'>Logout</p>
                </div>
            </div>
           }
            
        </div>
            <Link to='/cart' className='relative'>
                <img src={assets.cart_icon} className='w-5 min-w-5 cursor-pointer' alt="" />
                <p className='absolute -right-1.25 -bottom-1.25 w-4 text-center leading-4 bg-black text-white aspect-square rounded-full text-[8px]'>{getCartCount()}</p>
            </Link>
            <img onClick={() => setVisible(true)} src={assets.menu_icon} className='sm:hidden w-5 cursor-pointer' alt="" />
      </div>
        {/* sidebar for small screen menu */}
        <div className={`absolute top-0 right-0 bottom-0 overflow-hidden bg-white transition ${visible ? 'w-full' : 'w-0'}`}>
            <div className='flex flex-col text-gray-600'>
                <div onClick={() => setVisible(false)} className='flex items-center gap-4 p-3 cursor-pointer'>
                    <img src={assets.dropdown_icon} className='rotate-180 h-4' alt="" />
                    <p>Back</p>
                </div>
                <NavLink onClick={() => setVisible(false)} className='py-2 pl-6 border' to='/'>HOME</NavLink>
                <NavLink onClick={() => setVisible(false)} className='py-2 pl-6 border' to='/collection'>COLLECTION</NavLink>
                <NavLink onClick={() => setVisible(false)} className='py-2 pl-6 border' to='/about'>ABOUT</NavLink>
                <NavLink onClick={() => setVisible(false)} className='py-2 pl-6 border' to='/contact'>CONTACT</NavLink>
            </div>
        </div>
    </div>
  )
}
