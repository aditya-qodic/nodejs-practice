import * as productRepository from '../repositories/productRepository.js';

// Get all products with search, filter and sort
export const getAllProducts = (filters) => {
    return productRepository.getAllProducts(filters);
};

// Create product
export const createProduct = (data) => {
    return productRepository.createProduct(data);
};

// Create multiple products
export const createManyProducts = (data) => {
    return productRepository.createManyProducts(data);
};

// Get product by ID
export const getProductById = (id) => {
    return productRepository.getProductById(id);
};

// Update product
export const updateProduct = (id, data) => {
    return productRepository.updateProduct(id, data);
};

// Delete product
export const deleteProduct = (id) => {
    return productRepository.deleteProduct(id);
};

// Delete products by category
export const deleteProductsByCategory = (category) => {
    return productRepository.deleteProductsByCategory(category);
};