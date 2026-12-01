import { Product } from '../models/index.js';

// Escape special regex characters
const escapeRegex = (value) => {
    return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
};

// Get all products with search, filter and sort
export const getAllProducts = (filters = {}) => {
    const query = {};

    // Search by brand name (partial, case-insensitive)
    if (filters.brand_name) {
        query.brand_name = {
            $regex: escapeRegex(filters.brand_name),
            $options: 'i'
        };
    }

    // Filter by color
    if (filters.color) {
        query.color = filters.color.toUpperCase();
    }

    // Filter by gender
    if (filters.gender) {
        query.gender = filters.gender.toUpperCase();
    }
    // Filter by Quantity 
    if (filters.available_quantity !== undefined) {
        query.available_quantity = Number(filters.available_quantity);
    }

    // Filter by category
    if (filters.category) {
        query.category = filters.category.toUpperCase();
    }

    // Filter by size
    if (filters.size) {
        query.size = filters.size;
    }

    // Filter by price range
    const priceFilter = {};

    if (filters.priceGte !== undefined) {
        priceFilter.$gte = Number(filters.priceGte);
    }

    if (filters.priceLte !== undefined) {
        priceFilter.$lte = Number(filters.priceLte);
    }

    if (Object.keys(priceFilter).length > 0) {
        query.price = priceFilter;
    }

    // Sorting
    const allowedSortFields = [
        'price',
        'brand_name',
        'available_quantity',
        'createdAt'
    ];

    const sort = {};

    if (filters.sort) {
        if (allowedSortFields.includes(filters.sort)) {
            sort[filters.sort] = filters.order === 'asc' ? 1 : -1;
        }
    }

    // Default sorting
    if (Object.keys(sort).length === 0) {
        sort.createdAt = -1;
    }

    return Product.find(query).sort(sort);
};

// Create product
export const createProduct = (data) => {
    return Product.create(data);
};

// Create multiple products
export const createManyProducts = (data) => {
    return Product.insertMany(data);
};

// Get product by ID
export const getProductById = (id) => {
    return Product.findById(id);
};

// Update product
export const updateProduct = (id, data) => {
    return Product.findByIdAndUpdate(id, data, {
        returnDocument: 'after',
        runValidators: true
    });
};


// Delete product
export const deleteProduct = (id) => {
    return Product.findByIdAndDelete(id);
};

// Delete products by category
export const deleteProductsByCategory = (category) => {
    return Product.deleteMany({
        category: category.toUpperCase()
    });
};