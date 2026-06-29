import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext';
import axios from 'axios';
import { toast } from 'react-toastify';

export default function Login() {
  const [currentState, setCurrentState] = useState('Login');
  const {token, setToken, navigate, backendURL} = useContext(ShopContext);
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    try {
      if (currentState === "Sign Up"){

        const response = await axios.post(backendURL + "/api/user/register", {name, email, password})
        if(response.data.success){
          setToken(response.data.token);
          localStorage.setItem("token", response.data.token)
        } else{
          toast.error(response.data.message);
        }
      } else {
        const response = await axios.post(backendURL + "/api/user/login", {email, password})
        if(response.data.success) {
          setToken(response.data.token)
          console.log(response.data.token)
          localStorage.setItem("token", response.data.token)
        } else {
          toast.error(response.data.message)
        }
      }
    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }

  useEffect(()=>{
    if(token){
      navigate('/')
    }
  },[token])
  return (
    <form onSubmit={onSubmitHandler} className='flex flex-col items-center w-[90%] sm:max-w-96 m-auto mt-14 gap-4 text-gray-700'>
      <div className='inline-flex items-center gap-2 mb-2 mt-10'>
        <p className='prata-regular text-3xl'>{currentState}</p>
        <hr className='border-none h-[1.5px] w-8 bg-gray-500' />
      </div>
      {currentState == 'Login' ? '' : <input onChange={(e)=> setName(e.target.value)} value={name} className='w-full py-2 px-3 border border-gray-800' type='text' placeholder='Name' required/> }
      <input className='w-full py-2 px-3 border border-gray-800' onChange={(e)=> setEmail(e.target.value)} value={email} type='email' placeholder='Email' required/>
      <input className='w-full py-2 px-3 border border-gray-800' onChange={(e)=> setPassword(e.target.value)} value={password} type='text' placeholder='Password' required/>
      
      <div className='flex w-full justify-between text-sm -mt-2'>
        <p className='cursor-pointer'>Forgot your password?</p>
        {
          currentState === 'Login' 
          ? <p onClick={()=> setCurrentState('Sign Up')} className='cursor-pointer'>Create Account</p> 
          : <p onClick={()=> setCurrentState('Login')} className='cursor-pointer'>Login</p> 
        }
      </div>
      <button className='bg-black text-white px-13 py-3 cursor-pointer rounded-sm'>{currentState == 'Login' ? 'Sign in' : 'Sign Up'}</button>
    </form>
  )
}
