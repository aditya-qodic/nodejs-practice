import mongoose from "mongoose";

const sessionSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        ipAddress: {
            type: String
        },

        device: {
            type: String
        },

        browser: {
            type: String
        },

        os: {
            type: String
        },

        userAgent: {
            type: String
        },

        isActive: {
            type: Boolean,
            default: true
        },

        lastUsedAt: {
            type: Date,
            default: Date.now
        },

        expiresAt: {
            type: Date,
            required: true
        }
    },
    {
        timestamps: true
    }
);

// Automatically delete expired sessions
sessionSchema.index(
    { expiresAt: 1 },
    { expireAfterSeconds: 0 }
);


export default sessionSchema;