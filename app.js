
require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const path = require("path");

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve HTML form
app.use(express.static(path.join(__dirname, "public")));

// Home route
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

// API Routes
app.use("/api/department", require("./routes/DepartmentRoutes"));
app.use("/api/parents", require("./routes/ParentsRoutes"));
app.use("/api/staff", require("./routes/StaffRoutes"));
app.use("/api/student", require("./routes/StudentRoutes"));

// 404 route
app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});

// MongoDB Atlas Connection
const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Atlas Connected Successfully");

        app.listen(PORT, () => {
            console.log(`Server running at http://localhost:${PORT}`);
        });
    })
    .catch((error) => {
        console.log("MongoDB Connection Failed:", error.message);
    });
