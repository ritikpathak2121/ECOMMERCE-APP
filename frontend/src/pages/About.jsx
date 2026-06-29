import React from 'react'
import Title from '../components/Title';
import { assets } from '../assets/assets';
import NewsletterBox from '../components/NewsletterBox';


export default function About() {
  return (
    <div>
      <div className='text-2xl text-center pt-8 border-t'>
        <Title text1={'ABOUT'} text2={'US'}/>
      </div>

      <div className='my-10 flex flex-col md:flex-row gap-16'>
        <img src={assets.about_img} className='w-full md:max-w-112.5'/>
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
          <p>Welcome to Forever, where fashion meets comfort and confidence. We are a modern clothing brand dedicated to providing high-quality, stylish, and affordable apparel for individuals who want to express themselves through fashion.</p>
          <p>We are committed to delivering exceptional products, outstanding customer service, and a seamless online shopping experience. From selecting premium materials to ensuring reliable delivery, every step of our process is focused on customer satisfaction.</p>
          <b className='text-gray-800'>Our Mission</b>
          <p>Our mission is to provide fashionable, comfortable, and high-quality clothing at affordable prices while delivering an exceptional shopping experience. We strive to empower individuals to express their unique style with confidence and convenience.</p>
        </div>
      </div>
      <div className='text-xl py-4'>
        <Title text1={'WHY'} text2={'CHOOSE US'} />
      </div>
      <div className='flex flex-col md:flex-row text-sm mb-20'>
        <div className='border border-gray-500 px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Premium Quality Materials:</b>
          <p className='text-gray-600'>We carefully select high-quality fabrics to ensure comfort, durability, and long-lasting performance.</p>
        </div>
        <div className='border border-gray-500 px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Trendy and Modern Designs:</b>
          <p className='text-gray-600'>We carefully select high-quality fabrics to ensure comfort, durability, and long-lasting performance.</p>
        </div>
        <div className='border border-gray-500 px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Customer-Centric Shopping Experience:</b>
          <p className='text-gray-600'>Customer satisfaction is at the heart of everything we do. From easy navigation on our website to responsive support services. </p>
        </div>
      </div>
      <NewsletterBox />
    </div>
  )
}
