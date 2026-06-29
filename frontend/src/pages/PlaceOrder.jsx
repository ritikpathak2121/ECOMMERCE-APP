import React, { useContext, useState } from 'react'
import Title from '../components/Title'
import CartTotal from '../components/CartTotal'
import { assets } from '../assets/assets'
import { ShopContext } from '../context/ShopContext';
import axios from 'axios';
import { toast } from 'react-toastify';

export default function PlaceOrder() {

  const [method, setMethod] = useState('cod');
  const {navigate, backendURL, token, cartItem, setCartItem, getCartAmount, delivery_fee, products } = useContext(ShopContext);
  const [formData, setFormData] = useState({
      firstName: '',
      lastName: '',
      email: '',
      street: '',
      city: '',
      state: '',
      country: '',
      zipcode: '',
      phone: ''
    })
    console.log("method", method)
    const onChangeHandler = (event) => {
      const name = event.target.name;
      const value = event.target.value;
      
    setFormData(data => ({...data,[name]:value}))
    }

    const initPay = async (order) => {
       const options = {
        key: import.meta.env.VITE_RAZORPAY_TEST_ID,
        amount: order.amount,
        currency: order.currency,
        name: 'Order Payment',
        description: 'Order Payment',
        order_id: order.id,
        receipt: order.receipt,
        handler: async (response) => {
          console.log(response)
          try {
            const {data} = await axios.post(backendURL + '/api/order/verifyRazorpay', response, {headers: {token}} )
            if(data.success){
              navigate('/orders')
              setCartItem({})
            }
          } catch (error) {
            console.log(error)
          }
        }
      }
      const rzp = new window.Razorpay(options)
      rzp.open()
    }

    // console.log(formData)

    const onSubmitHandler = async (e) => {
      e.preventDefault()
      try {
        let orderItems = []

        for(const items in cartItem){
          for(const item in cartItem[items]){
            if(cartItem[items][item] > 0){
              const itemInfo = structuredClone(products.find(product => product._id === items))
              if(itemInfo){
                itemInfo.size = item
                itemInfo.quantity = cartItem[items][item]
                orderItems.push(itemInfo)
              }
            }
          }
        }
        let orderData = {
          address: formData,
          items: orderItems,
          amount: getCartAmount() + delivery_fee
        }
        console.log(orderData.items)
        console.log(cartItem)
        switch(method){
          // API calls For COD
          case 'cod':
            const response = await axios.post(backendURL + '/api/order/place', orderData, {headers: {token}})
            console.log(response)
            if(response.data.success){
              setCartItem({})
              navigate('/orders')
            } else{
              toast.error(response.data.message)
            }
            break;

          case 'stripe':
            const responseStripe = await axios.post(backendURL + '/api/order/stripe', orderData, {headers:{token}})
            if(responseStripe.data.success){
              const {session_url} = responseStripe.data
              window.location.replace(session_url)
            } else {
              toast.error(responseStripe.data.message)
            }
            break;
          
          case 'razorpay':
            try {
              const response = await axios.post(backendURL + '/api/order/razorpay', orderData, {headers:{token}})
              if(response.data.success){
                initPay(response.data.order)
              }
            } catch (error) {
              
            }
          }
      } catch (error) {
        console.log(error)
      }
    }

  return (
    <form onSubmit={onSubmitHandler} className='flex flex-col sm:flex-row justify-between gap-4 pt-5 sm:pt-14 min-h-[80vh]'>
      {/* ---------- left side ----------- */}
      
      <div className='flex flex-col gap-4 w-full sm:max-w-120 '>

        <div className='text-xl sm:text-2xl my-3'>
          <Title text1={'DELIVERY'} text2={'INFORMATION'}/>
        </div>
        <div className='flex gap-3'>
          <input required onChange={onChangeHandler} name='firstName' value={formData.firstName} className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type='text' placeholder='Enter Your First name' />
          <input required onChange={onChangeHandler} name='lastName' value={formData.lastName} className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type='text' placeholder='Enter Your Last name' />
        </div>
          <input required onChange={onChangeHandler} name='email' value={formData.email} className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type='email' placeholder='Email' />
          <input required onChange={onChangeHandler} name='street' value={formData.street} className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type='text' placeholder='Street' />
        <div className='flex gap-3'>
          <input required onChange={onChangeHandler} name='state' value={formData.state} className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type='text' placeholder='State' />
          <input required onChange={onChangeHandler} name='city' value={formData.city} className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type='text' placeholder='City' />
        </div>
        <div className='flex gap-3'>
          <input required onChange={onChangeHandler} name='zipcode' value={formData.zipcode} className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type='number' placeholder='Zip Code' />
          <input required onChange={onChangeHandler} name='country' value={formData.country} className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type='text' placeholder='Country' />
        </div>
          <input required onChange={onChangeHandler} name='phone' value={formData.phone} className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type='number' placeholder='Phone' />
      </div>
      {/* ----------- Right Side ----------- */}
      <div className='mt-8'>
        <div className='mt-8 min-w-80'>
          <CartTotal />
        </div>

        <div className='mt-12'>
          <Title text1={'PAYMENT'} text2={'METHOD'} />
          {/* ----- Payment method ------ */}
          <div className='flex gap-3 flex-col lg:flex-row '>
            <div onClick={()=> setMethod('stripe')} className='flex items-center gap-3 border p-2 px-3 cursor-pointor'>
              <p className={`min-w-3.5 h-3.5 rounded-full ${method == 'stripe' ? 'bg-green-400' : ''}`}></p>
              <img className='h-5 mx-4 cursor-pointer' src={assets.stripe_logo}/>
            </div>
            <div onClick={()=> setMethod('razorpay')} className='flex items-center gap-3 border p-2 px-3 cursor-pointor'>
              <p className={`min-w-3.5 h-3.5 rounded-full ${method == 'razorpay' ? 'bg-green-400' : ''}`}></p>
              <img className='h-5 mx-4 cursor-pointer' src={assets.razorpay_logo}/>
            </div>
            <div onClick={()=> setMethod('cod')} className='flex items-center gap-3 border p-2 px-3 cursor-pointor'>
              <p className={`min-w-3.5 h-3.5 rounded-full ${method == 'cod' ? 'bg-green-400' : ''}`}></p>
              <p className='text-gray-500 text-sm font-medium cursor-pointer '>CASH ON DELIVERY</p>
            </div>
          </div> 
        </div>

        <div className='mt-8 w-full text-end'>
          <button type='submit' className='bg-black text-white text-sm px-16 py-3 cursor-pointer'>PLACE ORDERS</button>
        </div>
      </div>

    </form>
  )
}
