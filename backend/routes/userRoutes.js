import express from 'express'
import { adminLogin, loginUser, registerUser, userInfo } from '../controllers/userController.js';
import userAuth from '../middleware/auth.js';


const userRouter = express.Router();

userRouter.post('/register', registerUser);
userRouter.post('/login', loginUser);
userRouter.post('/admin', adminLogin);
userRouter.post('/userInfo', userAuth, userInfo);

export default userRouter; 