
import "dotenv/config";
import express from "express";
import helmet from "helmet";
import cors from "cors";
import contactRoutes from "./routes/contact.js";

const app = express();

// Trust proxy only when deployed behind a trusted reverse proxy.
// Configure the correct proxy setup for your hosting provider.
if (process.env.TRUST_PROXY === "1") {
    app.set("trust proxy", 1);
}

// Security headers
app.use(helmet());

// CORS configuration
const allowedOrigins = [
    process.env.CLIENT_URL,
].filter(Boolean);

app.use(
    cors({
        origin(origin, callback) {
            // Allow requests without an Origin header (e.g. health checks).
            if (!origin || allowedOrigins.includes(origin)) {
                return callback(null, true);
            }

            return callback(new Error("Origin not allowed by CORS"));
        },
        methods: ["GET", "POST", "OPTIONS"],
        allowedHeaders: ["Content-Type"],
    })
);

// Request body limit
app.use(express.json({ limit: "10kb" }));

// Health check
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "SAATHORA API is running",
    });
});

// Contact API
app.use("/api/contact", contactRoutes);

// Handle invalid routes
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "API endpoint not found.",
    });
});

// Central error handler
app.use((err, req, res, next) => {
    console.error("Server error:", err.message);

    if (err.message === "Origin not allowed by CORS") {
        return res.status(403).json({
            success: false,
            message: "Request origin is not allowed.",
        });
    }

    return res.status(500).json({
        success: false,
        message: "Internal server error.",
    });
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`SAATHORA server running on port ${PORT}`);
});
