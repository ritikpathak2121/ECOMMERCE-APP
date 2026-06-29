import dns from "node:dns";

dns.setServers(["8.8.8.8", "1.1.1.1"]);

import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import connectDB from './config/mongodb.js'
import connectCloudinary from "./config/cloudinary.js";
import userRouter from "./routes/userRoutes.js";
import productRouter from "./routes/productRoutes.js";
import cartRouter from "./routes/cartRoutes.js";
import orderRouter from "./routes/orderRoutes.js";

// App config

const app = express()
const port = process.env.port || 4000
console.log("URI:", process.env.MONGODB_URI);
connectDB()
connectCloudinary()

// middleware 
app.use(express.json())
app.use(cors())


//Api endpoint

app.use('/api/user', userRouter)
app.use('/api/product', productRouter)
app.use('/api/cart', cartRouter)
app.use('/api/order', orderRouter)

app.get("/", (req, res)=> {
    res.send("Api working")
})


app.listen(port, ()=> console.log('server running on this PORT:', port))