import express from "express";
import config from "./src/config/env.js"
import connectDB from "./src/config/db.js";
import indexRoutes from "./src/routes/index.js"
import notFoundMiddleware from "./src/middleware/notFoundMiddleware.js";
import errorMiddleware from "./src/middleware/errorMiddleWare.js"

const app = express();

app.use(express.json())
const port = config.port


// Health Check
app.get("/", (req, res) => {
    return res.status(200).json({
        success: true,
        message: "Welcome to E-Commerce App"
    })
})

//API Routes
app.use("/api/v1", indexRoutes);

// Handle unknown routes
app.use(notFoundMiddleware);

// Global error handler
app.use(errorMiddleware)

await connectDB()

app.listen(port, () => console.log(`Server is running at Port ${port}`))