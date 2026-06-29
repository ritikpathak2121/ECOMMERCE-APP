import { createContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import axios from "axios"

export const ShopContext = createContext()

const ShopContextProvider = (props) => {

    const currency = "$"
    const delivery_fee = 10;
    const backendURL = import.meta.env.VITE_BACKEND_URL
    const [search, setSearch] = useState('');
    const [showSearch, setShowSearch] = useState(false);
    const [cartItem, setCartItem] = useState({});
    const [products, setProducts] = useState([]);
    const [token, setToken] = useState('')
    const navigate = useNavigate()


    const productsInfo = async () => {
        try {
            const response = await axios.get(backendURL + '/api/product/list')
            console.log("Highlight", response.data)
            if(response.data.success){
                setProducts(response.data.product)
            } else{
                toast.error(response.data.message)
            }
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(()=>{
        productsInfo()
    },[])
 
    const addToCart = async (itemId, size) => {
        
        let cartData = structuredClone(cartItem);

        if (!size) {
            toast.error('Please select product size');
        }

        if (cartData[itemId]) {
            if (cartData[itemId][size]) {
                cartData[itemId][size] += 1;
            }
            else {
                cartData[itemId][size] = 1;
            }
        }
        else {
            cartData[itemId] = {};
            cartData[itemId][size] = 1;
        }
        setCartItem(cartData);

        if(token) {
            try {
                const response = await axios.post(backendURL + "/api/cart/add" , {itemId, size}, {headers: {token}})
                console.log("res",response)
            } catch (error) {
                console.log(error)
                toast.error(error.message)
            }
        }
    }

    // useEffect(()=>{
    //     console.log(cartItem);
    // },[cartItem])

    const updateQuantity = async (itemId, size, quantity) => {

        let cartData = structuredClone(cartItem);

        cartData[itemId][size] = quantity;

        setCartItem(cartData); 

        if(token) {
            try {
                await axios.post(backendURL + "/api/cart/update" , {itemId, size, quantity}, {headers: {token}})
            } catch (error) {
                console.log(error)
                toast.error(error.message)
            }
        }
    }

    const getCartCount = ()  =>{
        let totalCount = 0;
        // if(!cartItem.size) {
        //     totalCount = 0;
        // }
        for (const items in cartItem){
            for (const item in cartItem[items]){
                try {
                    if (cartItem[items][item] > 0){
                        totalCount += cartItem[items][item];
                    }
                } catch (error) {
                    
                }
            }
        }
        return totalCount;
    }

    const getCartAmount =  () => {
        let totalAmount = 0;

        for (const items in cartItem) {
            let itemInfo = products.find((product)=> product._id == items);
            for(const item in cartItem[items]){
                try {
                    if(cartItem[items][item] > 0){
                        totalAmount += itemInfo.price * cartItem[items][item];
                    }
                } catch (error) {
                    
                }
            }
        }
        return totalAmount;
    }

    const getUserCart = async (token) => {
        try {
            // console.log("token...",token)
            const response = await axios.post(backendURL + "/api/cart/get" , {}, {headers: {token}})
            setCartItem(response.data.cartData)
        } catch (error) {
            console.log(error)
            toast.error(error.message)
        }
    }

    useEffect(()=> {
        if(!token && localStorage.getItem("token")){
            setToken(localStorage.getItem("token"))
            getUserCart(localStorage.getItem("token"))
        }
    }, [])

    const value ={ 
        products, currency, delivery_fee,search, setSearch, showSearch, setShowSearch, setCartItem,
        cartItem, addToCart, getCartCount, updateQuantity, getCartAmount, navigate, token, setToken, backendURL
    }

    return (
        <ShopContext.Provider value={value}>
            {props.children}
        </ShopContext.Provider>
    )
}

export default ShopContextProvider;