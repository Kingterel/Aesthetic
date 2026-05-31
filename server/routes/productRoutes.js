const express = require('express');
const router = express.Router();
const { getAllProducts, getProductById, createProduct, updateProduct, deleteProduct, getLowStockProducts } = require('../controllers/productController');
const { protect, authorize } = require('../middlewares/authMiddleware');

router.route('/')
    .get(protect, getAllProducts)
    .post(protect, authorize('Admin', 'Staff'), createProduct);

router.route('/low-stock')
    .get(protect, authorize('Admin', 'Staff'), getLowStockProducts);

router.route('/:id')
    .get(protect, getProductById)
    .put(protect, authorize('Admin', 'Staff'), updateProduct)
    .delete(protect, authorize('Admin'), deleteProduct);

module.exports = router;
