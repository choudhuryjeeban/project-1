
const express = require("express");

const app = express();

const PORT = process.env.PORT || 3000;

// Home route
app.get("/", (req, res) => {
    res.send("Hello! Node.js application deployed successfully using Docker and GitHub Actions!");
});

// Health check route
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "UP",
        message: "Node.js application is running successfully"
    });
});

// Server
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running on port ${PORT}`);
});
