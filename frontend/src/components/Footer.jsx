import React from 'react'
import { assets } from '../assets/assets'

export default function Footer() {
  return (
    <div>
      <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>
        <div>
            <img src={assets.logo} className='w-32 mb-5' alt='' />
            <p className='w-full md:w-2/3 text-gray-600'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Eaque illo aut unde deleniti, inventore repellat nemo esse ab possimus odit, officiis quisquam laudantium atque reprehenderit dolores ad dicta porro pariatur.</p>
        </div>
        <div>
            <p className='text-xl font-medium mb-5'>COMPANY</p>
            <ul className='flex flex-col gap-1 text-gray-600'>
                <li>Home</li>
                <li>About us</li>
                <li>Delivery</li>
                <li>Privacy policy</li>
            </ul>
        </div>
        <div>
            <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
            <ul className='flex flex-col gap-1 text-gray-600'>
                <li>+1 8353 8888 2222</li>
                <li>contact@foreveryone.com</li>
            </ul>
        </div>

      </div>

      <div>
        <hr/>
            <p className='text-sm py-5 text-center'>Copyright 2026@ forever.com - All Right Reseverd.</p>
        </div>

    </div>
  )
}
