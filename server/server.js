const express = require("express");
const cors = require("cors");
const path = require("path");
const dotenv = require("dotenv");

const envPath = path.resolve(__dirname, ".env");
console.log(`Attempting to load .env from: ${envPath}`);
const envResult = dotenv.config({ path: envPath });

if (envResult.error) {
    console.error(`Error loading .env file from ${envPath}:`, envResult.error);
} else {
    console.log(`.env loaded successfully from ${envPath}. Keys found:`, Object.keys(envResult.parsed || {}));
}

const resumeRoutes = require("./routes/resumeRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Resume Skill Analyzer Backend Running");
});

app.use("/api/resume", resumeRoutes);

// Generic error handler to ensure JSON responses on unexpected errors
app.use((err, req, res, next) => {
    console.error("Unhandled API Error:", err && (err.stack || err.message));
    res.status(500).json({ message: "Internal server error" });
});

// Process-level error handlers to catch issues during startup or async operations
process.on("uncaughtException", (err) => {
    console.error("CRITICAL: Uncaught Exception:", err.stack || err);
    // Give time for logs to be written before exiting
    setTimeout(() => process.exit(1), 1000);
});

process.on("unhandledRejection", (reason, promise) => {
    console.error("CRITICAL: Unhandled Rejection at:", promise, "reason:", reason);
});

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
}).on("error", (err) => {
    if (err.code === "EADDRINUSE") {
        console.error(`ERROR: Port ${PORT} is already in use. Please close the other process or use a different port.`);
    } else {
        console.error("ERROR: Server failed to start:", err.message);
    }
    process.exit(1);
});
