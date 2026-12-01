import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
    {
        brand_name: {
            type: String,
            required: true,
            trim: true
        },

        color: {
            type: [String],
            required: true
        },

        price: {
            type: Number,
            required: true,
            min: 0
        },

        gender: {
            type: String,
            enum: ['MALE', 'FEMALE', 'BOTH'],
            required: true
        },

        available_quantity: {
            type: Number,
            required: true,
            default: 0,
            min: 0
        },

        size: {
            type: [String],
            required: true
        },

        category: {
            type: String,
            enum: [
                'SNEAKERS',
                'FORMAL',
                'SPORTS',
                'CASUAL',
                'BOOTS',
                'SLIPPERS'
            ],
            required: true
        }
    },
    {
        timestamps: true
    }
);

const Product = mongoose.model('Product', productSchema, 'products');

export default Product;