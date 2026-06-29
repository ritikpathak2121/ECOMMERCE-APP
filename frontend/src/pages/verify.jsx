import axios from 'axios';
import React from 'react'
import { useContext } from 'react';
import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { ShopContext } from '../context/ShopContext';

export default function Verify() {
    const {navigate, backendURL, token, cartItem, setCartItem, getCartItems, getCartAmount, delivery_fee, products } = useContext(ShopContext);
    const [searchParams, setSearchParams] = useSearchParams()
    const success = searchParams.get("success")
    const orderId = searchParams.get("orderId")
    console.log(success)
    console.log(orderId)

    const verifyStripe = async (req, res) => {
        try {
            if(!token) {
                return null
            }
            const response = await axios.post(backendURL + "/api/order/verifyStripe", {success, orderId}, {headers:{token}})
            console.log(response)
            if(response.data.success){
                setCartItem({})
                navigate('/orders')
            }else {
                // navigate('/cart')
            }
        } catch (error) {
            console.log(error)
            toast.error(error.message)
        }
    }


    useEffect(()=>{
        verifyStripe()
    },[token])

    return (
    <div>
      
    </div>
  )
}
