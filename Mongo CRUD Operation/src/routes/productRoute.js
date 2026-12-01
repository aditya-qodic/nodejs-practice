import express from 'express';
import * as productController from '../controllers/productController.js';

const router = express.Router();

// CREATE
router.post('/', productController.createProduct);
router.post('/bulk', productController.createManyProducts);

// READ, SEARCH, FILTER AND SORT
router.get('/', productController.getAllProducts);
router.get('/:id', productController.getProductById);

// UPDATE
router.patch('/:id', productController.updateProduct);

// DELETE
router.delete('/category', productController.deleteProductsByCategory);
router.delete('/:id', productController.deleteProduct);

export default router;