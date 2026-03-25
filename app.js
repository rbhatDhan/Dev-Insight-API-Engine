const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();
const insightRoutes = require("./routes/insightRoutes");

const app = express();

// ======================
// MIDDLEWARE
// ======================
app.use(express.json());

// ======================
// DATABASE CONNECTION
// ======================
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected ✅"))
.catch(err => console.log("DB Error:", err));

// ======================
// ROUTES IMPORT
// ======================
const testRoutes = require("./routes/testRoutes");
const authRoutes = require("./routes/authRoutes");

// ======================
// ROUTES USAGE
// ======================
app.use("/api", testRoutes);
app.use("/api/auth", authRoutes);
app.use("/api", insightRoutes);

// ======================
// DEFAULT ROUTE (optional)
// ======================
app.get("/", (req, res) => {
    res.send("API is running 🚀");
});

// ======================
// GLOBAL ERROR HANDLER (basic)
// ======================
app.use((err, req, res, next) => {
    res.status(500).json({
        message: "Something went wrong",
        error: err.message
    });
});

// ======================
// START SERVER
// ======================
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT} 🚀`);
});