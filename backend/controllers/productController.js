import {v2 as cloudinary} from 'cloudinary'
import productModel from '../models/productModel.js';


// add Product 
const addProduct = async (req, res) => {
    try {
        const {name, description, price, category, subCategory, sizes, bestSeller} = req.body
        
        const image1 = req.files?.image1?.[0];
        const image2 = req.files?.image2?.[0];
        const image3 = req.files?.image3?.[0];
        const image4 = req.files?.image4?.[0];


        // console.log(name, description, price, category, subCategory, sizes, bestSeller);
        
        const images = [image1, image2, image3, image4].filter((item)=> item !== undefined );

        let imagesUrl = await Promise.all(
            images.map(async (item)=> {
                let result = await cloudinary.uploader.upload(item.path, {resource_type: 'image'});
                return result.secure_url
            })
        )

        const productData = {
            name,
            description,
            category,
            subCategory,
            sizes: JSON.parse(sizes),
            bestSeller: bestSeller == 'true' ? true : false,
            price: Number(price),
            image: imagesUrl,
            date: Date.now()
        }

        console.log(productData);

        const product = new productModel(productData);
        await product.save()

        res.json({success: true, message: 'Product Added'})
        
    } catch (error) {
        console.log(error);
        res.json({success: false, message: error.message})
    }
}

// veiw product info 
const listProduct = async (req, res) => {
    try {
        const product = await productModel.find({})
        res.json({success: true, product})
    } catch (error) {
        console.log(error);
        res.json({success: false, message: error.message})
    }
}

// remove Product 
const removeProduct = async (req, res) => {
    try {
        await productModel.findByIdAndDelete(req.body.id)
        res.json({success: true, message: 'Product Removed'})
    } catch (error) {
        console.log(error);
        res.json({success: false, message: error.message})
    }
}

// add single Product info
const singleProduct = async (req, res) => {
    try {
       const singleProductInfo =  await productModel.findById(req.body.id)
       res.json({success:  true, singleProductInfo})
    } catch (error) {
        console.log(error);
        res.json({success: false, message: error.message})
    }
}




export {addProduct, removeProduct, singleProduct, listProduct}