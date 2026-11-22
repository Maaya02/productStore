import mongoose from 'mongoose'

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    image: {
        type: String,
        required: true
    }
}, {
    timestamps: true // createdat and updated at fields in each document
});

// now we are going to create our product model

const Product = mongoose.model('Product', productSchema)

export default Product;