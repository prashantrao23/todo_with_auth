
const express = require('express');
const router = express.Router();

const {
    getProducts,
    getProductById,
    addProduct,
    editProduct,
    deleteProduct
} = require('../controllers/product');

const { checkAuth, optionalAuth } = require('../middleware/checkAuth');

// Public routes
router.get('/', optionalAuth, getProducts);
router.get('/:id', getProductById);

// Protected routes
router.post('/add', checkAuth, addProduct);
router.post('/edit/:id', checkAuth, editProduct);
router.post('/delete/:id', checkAuth, deleteProduct);

module.exports = router;
