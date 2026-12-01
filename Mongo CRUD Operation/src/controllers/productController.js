import * as productService from '../services/productService.js';

// Get all products with search, filter and sort
export const getAllProducts = async (req, res) => {
    const filters = {
        brand_name: req.query.brand_name,
        color: req.query.color,
        gender: req.query.gender,
        category: req.query.category,
        available_quantity: req.query.available_quantity,
        size: req.query.size,
        priceGte: req.query['price[gte]'],
        priceLte: req.query['price[lte]'],
        sort: req.query.sort,
        order: req.query.order
    };

    const products = await productService.getAllProducts(filters);

    return res.status(200).json({
        success: true,
        count: products.length,
        data: products
    });
};

// Create product
export const createProduct = async (req, res) => {
    const product = await productService.createProduct(req.body);

    return res.status(201).json({
        success: true,
        message: 'Product created successfully',
        data: product
    });
};

// Create multiple products
export const createManyProducts = async (req, res) => {
    const products = await productService.createManyProducts(req.body);

    return res.status(201).json({
        success: true,
        message: 'Products created successfully',
        count: products.length,
        data: products
    });
};

// Get product by ID
export const getProductById = async (req, res) => {
    const product = await productService.getProductById(req.params.id);

    if (!product) {
        return res.status(404).json({
            success: false,
            message: 'Product not found'
        });
    }

    return res.status(200).json({
        success: true,
        data: product
    });
};

// Update product
export const updateProduct = async (req, res) => {
    const product = await productService.updateProduct(
        req.params.id,
        req.body
    );

    if (!product) {
        return res.status(404).json({
            success: false,
            message: 'Product not found'
        });
    }

    return res.status(200).json({
        success: true,
        message: 'Product updated successfully',
        data: product
    });
};

// Delete product
export const deleteProduct = async (req, res) => {
    const product = await productService.deleteProduct(req.params.id);

    if (!product) {
        return res.status(404).json({
            success: false,
            message: 'Product not found'
        });
    }

    return res.status(200).json({
        success: true,
        message: 'Product deleted successfully',
        data: product
    });
};

// Delete products by category
export const deleteProductsByCategory = async (req, res) => {
    const result = await productService.deleteProductsByCategory(
        req.query.category
    );

    return res.status(200).json({
        success: true,
        message: 'Products deleted successfully',
        deletedCount: result.deletedCount
    });
};