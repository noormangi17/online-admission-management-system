require("dotenv").config();

console.log("=================================");
console.log("Current Directory :", __dirname);
console.log("Mongo URI :", process.env.MONGO_URI);
console.log("=================================");

const express = require("express");
const cors = require("cors");
const path = require("path");
const fs = require("fs");

const connectDB = require("./config/db");

const app = express();

// Connect Database
connectDB();

// Middleware - Dynamic CORS Support
const allowedOrigins = [];
if (process.env.FRONTEND_URL) allowedOrigins.push(process.env.FRONTEND_URL.replace(/\/$/, ""));
if (process.env.FRONTEND_URLS) {
    process.env.FRONTEND_URLS.split(',').map(s => s.trim().replace(/\/$/, "")).filter(Boolean).forEach(u => allowedOrigins.push(u));
}
allowedOrigins.push("http://localhost:5173", "http://localhost:3000", "http://localhost:5174", "https://online-admission-management-system.vercel.app");

console.log('Allowed CORS origins:', allowedOrigins);

app.use(cors({
    origin: function (origin, callback) {
        if (!origin) return callback(null, true);
        const cleanOrigin = origin.replace(/\/$/, "");
        if (allowedOrigins.length === 0 || allowedOrigins.includes(cleanOrigin) || allowedOrigins.includes("*")) {
            return callback(null, true);
        }
        // Allow origin dynamically in production for seamless communication
        return callback(null, true);
    },
    credentials: true,
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static Upload Folder (with Cross-Network CORS Headers)
const uploadsPath = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadsPath)) {
    fs.mkdirSync(uploadsPath, { recursive: true });
}
const subfolders = ["photos", "marksheets", "idproofs"];
subfolders.forEach((sub) => {
    const subPath = path.join(uploadsPath, sub);
    if (!fs.existsSync(subPath)) {
        fs.mkdirSync(subPath, { recursive: true });
    }
});

const staticUploadsHandler = express.static(uploadsPath, {
    setHeaders: (res) => {
        res.setHeader("Access-Control-Allow-Origin", "*");
        res.setHeader("Cross-Origin-Resource-Policy", "cross-origin");
    }
});
app.use("/uploads", staticUploadsHandler);
app.use("/api/uploads", staticUploadsHandler);

// Health Route
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Admission Management System API Running"
    });
});

// Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/applications", require("./routes/applicationRoutes"));
app.use("/api/courses", require("./routes/courseRoutes"));
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/notifications", require("./routes/notificationRoutes"));
app.use("/api/reports", require("./routes/reportRoutes"));
app.use("/api/settings", require("./routes/settingsRoutes"));
app.use("/api/dashboard", require("./routes/dashboardRoutes"));

// 404 Handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route Not Found"
    });
});

// Global Error Handler
app.use((err, req, res, next) => {
    console.error(err.stack);

    res.status(err.statusCode || 500).json({
        success: false,
        message: err.message || "Internal Server Error"
    });
});
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on Port ${PORT}`);
});
