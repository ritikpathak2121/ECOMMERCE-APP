import axios from 'axios';
import React from 'react'
import { useContext } from 'react';
import { useState } from 'react'
import { ShopContext } from '../context/ShopContext';
import { useEffect } from 'react';
import Title from '../components/Title';

export default function profile() {
  const [userInfo, setUserInfo] = useState([]);
  const {navigate, backendURL, token, cartItem, setCartItem, getCartAmount, delivery_fee, products } = useContext(ShopContext);

  const user = async () => {
    try {
      const response = await axios.post(backendURL + "/api/user/userInfo", {}, {headers:{token}})
      console.log(response.data.success)
      if(response.data.success){
        setUserInfo(response.data.userInfo)
      }
    } catch (error) {
      
    }
  }
  console.log(userInfo)
  useEffect(()=>{
    user()
  },[token])
  return (
    <div>
      <div className='text-2xl text-center pt-8 border-t'>
        <Title text1={'MY'} text2={'PROFILE'}/>
      </div>
      <div className='mt-10 flex flex-col gap-2'>
        <p className='text-xl font-bold'>Name: <span className=' text-gray-700'>{userInfo.name}</span></p>
        <p className='text-xl font-bold'>Email: <span className=' text-gray-700'>{userInfo.email}</span></p>
      </div>
    </div>
  )
}
