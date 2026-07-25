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

// Smart Multi-Path Upload Handler (Railway Volume & Local Compatibility)
app.use(["/uploads", "/api/uploads"], (req, res, next) => {
    const relPath = req.path; // e.g. /photos/profilePhoto-123.jpg or /profilePhoto-123.jpg
    const fileName = path.basename(relPath);

    const candidates = [
        path.join(__dirname, "uploads", relPath),
        path.join(__dirname, "uploads", "photos", fileName),
        path.join(__dirname, "uploads", "marksheets", fileName),
        path.join(__dirname, "uploads", "idproofs", fileName),
        path.join(__dirname, "uploads", fileName),
        path.join(process.cwd(), "uploads", relPath),
        path.join(process.cwd(), "uploads", "photos", fileName),
        path.join(process.cwd(), "uploads", "marksheets", fileName),
        path.join(process.cwd(), "uploads", "idproofs", fileName),
        path.join(process.cwd(), "uploads", fileName),
        path.join(process.cwd(), "backend", "uploads", relPath),
        path.join(process.cwd(), "backend", "uploads", "photos", fileName),
        path.join(process.cwd(), "backend", "uploads", "marksheets", fileName),
        path.join(process.cwd(), "backend", "uploads", "idproofs", fileName),
        path.join("/app/backend/uploads", relPath),
        path.join("/app/backend/uploads/photos", fileName),
        path.join("/app/uploads", relPath),
        path.join("/app/uploads/photos", fileName),
    ];

    for (const cand of candidates) {
        try {
            if (fs.existsSync(cand) && fs.statSync(cand).isFile()) {
                res.setHeader("Access-Control-Allow-Origin", "*");
                res.setHeader("Cross-Origin-Resource-Policy", "cross-origin");
                return res.sendFile(path.resolve(cand));
            }
        } catch (e) {}
    }

    // Fallback placeholder image for legacy missing uploads
    if (req.path.match(/\.(jpg|jpeg|png|gif|webp|svg)$/i)) {
        res.setHeader("Content-Type", "image/svg+xml");
        res.setHeader("Access-Control-Allow-Origin", "*");
        return res.status(200).send(
            `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300">
                <rect width="300" height="300" fill="#0f172a"/>
                <circle cx="150" cy="110" r="45" fill="#3b82f6"/>
                <path d="M70 240 C70 180, 230 180, 230 240 Z" fill="#3b82f6"/>
                <text x="150" y="275" font-family="sans-serif" font-size="13" font-weight="bold" fill="#94a3b8" text-anchor="middle">Student Document Photo</text>
            </svg>`
        );
    }

    next();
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
