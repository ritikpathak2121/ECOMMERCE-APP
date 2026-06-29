import express from 'express'
import {placeOrder, allOrders, placeOrderRazorpay, placeOrderStripe, usersOrders, updateStatus, verifyStripe, verifyRazorpay} from '../controllers/orderControler.js'
import adminAuth from '../middleware/adminAuth.js';
import userAuth from '../middleware/auth.js';

const orderRouter = express.Router()

// Admin Features
orderRouter.post('/list', adminAuth, allOrders)
orderRouter.post('/status', adminAuth, updateStatus)

// Payment Features
orderRouter.post("/place", userAuth, placeOrder)
orderRouter.post("/razorpay", userAuth, placeOrderRazorpay)
orderRouter.post("/stripe", userAuth, placeOrderStripe)

//Verify Stripe Payment
orderRouter.post('/verifyStripe', userAuth, verifyStripe)

// verify Razorpay Payment
orderRouter.post('/verifyRazorpay', userAuth, verifyRazorpay)

// User Feature
orderRouter.post('/userorders', userAuth, usersOrders)

export default orderRouter;

