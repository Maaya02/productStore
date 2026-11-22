import express from 'express'

import { getProducts, getProductByName, updateProduct, addNewProduct, deleteProduct } from '../controllers/product.controller.js';

const router = express.Router();
const app = express()
app.use(express.json())

router.post('/', addNewProduct)
router.delete('/:id', deleteProduct)
router.get('/', getProducts)
router.get('/:name', getProductByName)
router.put('/:id', updateProduct)

export default router;