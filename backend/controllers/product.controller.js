import mongoose from "mongoose";
import Product from "../models/productModel.js";

export const getProducts = async (req, res) => {
    try {
        const products = await Product.find({})
        res.status(200).json({ success: true, data: products });

    } catch (error) {
        console.log("error in fetching products", error.message);
        res.status(500).json({ success: false, message: "Server Error" })
    }
}


export const getProductByName = async (req, res) => {
    const { name } = req.params
    console.log(name)
    try {
        const product = await Product.findOne({ name })


        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            })
        }
        res.status(200).json({ success: true, data: product })
    } catch (error) {
        console.error("Couldnt find the product you were looking for", error.message)
        res.status(500).json({ success: false, message: "Sever Error" })
    }
}

export const updateProduct = async (req, res) => {
    const { id } = req.params
    const product = req.body
    // check if product exists in the first place 
    if (!mongoose.Types.ObjectId.isValid(id))
        return res.status(404).json({ success: false, message: "No product is found with that id" })
    try {
        const updatedProduct = await Product.findByIdAndUpdate(id, product, { returnDocument: 'after' })
        res.status(200).json({ success: true, data: updatedProduct });
    } catch (error) {
        res.status(500).json({ success: false, message: "Server Error" });
        console.log(error);
    }
}

export const addNewProduct = async (req, res) => {
    const product = req.body; // user will send this data

    if (!product.name || !product.price || !product.image) {
        return res.status(400).json({ sucess: false, message: 'Please provide all required fields' })
    }

    const newProduct = new Product(product) // this new Product is coming from the productModel.js file that we had created 

    try {
        await newProduct.save(); // this will save it in the database
        res.status(201).json({ success: true, data: newProduct })
    } catch (error) {
        console.error("Error in Create Product: ", error.message);
        res.status(500).json({ sucess: false, message: "Server Error" })
    }

}


export const deleteProduct = async (req, res) => {
    const { id } = req.params
     if (!mongoose.Types.ObjectId.isValid(id))
        return res.status(404).json({ success: false, message: "No product is found with that id" })
    try {
        await Product.findByIdAndDelete(id);
        res.status(200).json({ success: true, message: "product deleted" })
    } catch (error) {
        console.error("error in deleting product", error.message)
        res.status(500).json({ success: false, message: "Server Error" })
    }
}
















































