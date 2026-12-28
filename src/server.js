require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");

const app = express();

const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/health", (req, res) => {
    res.json({ status: "Quiz API is running"});
})

const startServer = async () => {
    try{
        await connectDB();
        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        })
    } catch(error){
        console.error("Failed to start server:", error.message);
        process.exit(1);
    }
};

startServer();