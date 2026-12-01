import express, { urlencoded } from "express";

import config from "./config/env.js"
import connectDB from "./config/db.js";

import productRoutes from './routes/productRoute.js';
import errorMiddleware from './middleware/errorMiddleware.js';


const app = express()
const PORT = config.port;

app.use(express.json())


// Health Check
app.get("/", (req, res) => {
    return res.status(200).json({
        success: true,
        message: "Health Check Successfully"
    })
})

//API Routes
app.use('/api/v1/products', productRoutes);

// Error middleware (must be registered after routes)
app.use(errorMiddleware);

// Connect to DB
await connectDB();

app.listen(PORT, () => console.log(`Server is listening to port ${PORT}`))