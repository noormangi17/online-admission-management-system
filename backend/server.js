require("dotenv").config();

console.log("=================================");
console.log("Current Directory :", __dirname);
console.log("Process CWD       :", process.cwd());
console.log("Mongo URI         :", process.env.MONGO_URI);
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

app.use(cors({
    origin: function (origin, callback) {
        if (!origin) return callback(null, true);
        const cleanOrigin = origin.replace(/\/$/, "");
        if (allowedOrigins.length === 0 || allowedOrigins.includes(cleanOrigin) || allowedOrigins.includes("*")) {
            return callback(null, true);
        }
        return callback(null, true);
    },
    credentials: true,
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Multi-location Static Upload Middleware for Railway Persistent Volume Compatibility
const possibleUploadDirs = [
    path.join(__dirname, "uploads"),
    path.join(process.cwd(), "uploads"),
    path.join(process.cwd(), "backend", "uploads"),
    "/app/backend/uploads",
    "/app/uploads",
];

possibleUploadDirs.forEach((dir) => {
    try {
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }
        const handler = express.static(dir, {
            setHeaders: (res) => {
                res.setHeader("Access-Control-Allow-Origin", "*");
                res.setHeader("Cross-Origin-Resource-Policy", "cross-origin");
            }
        });
        app.use("/uploads", handler);
        app.use("/api/uploads", handler);
    } catch (e) {
        console.error("Upload dir error:", e.message);
    }
});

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
