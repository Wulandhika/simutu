
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const pool = require("./config/database");

// Import routes
const authRoutes = require("./routes/authRoutes");

// Validasi JWT Secret
if (
    !process.env.JWT_SECRET ||
    !/^[a-f0-9]{128}$/i.test(process.env.JWT_SECRET)
) {
    throw new Error("JWT_SECRET belum dikonfigurasi dengan benar");
}

// Inisialisasi Express
const app = express();

// ==============================
// MIDDLEWARE
// ==============================

app.use(helmet());

app.use(cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173"
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ==============================
// ROUTE UTAMA
// ==============================

app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "API SIMUTU UIS berjalan"
    });
});

// ==============================
// DATABASE CONNECTION TEST
// ==============================

app.get("/api/health", async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT current_database() AS database"
        );

        res.status(200).json({
            success: true,
            message: "Database berhasil terhubung",
            database: result.rows[0].database
        });

    } catch (error) {
        console.error("Database error:", error.message);

        res.status(500).json({
            success: false,
            message: "Database gagal terhubung"
        });
    }
});

// ==============================
// AUTHENTICATION ROUTES
// ==============================

app.use("/api/auth", authRoutes);

// ==============================
// API PPEPP
// ==============================

// Route Penetapan (belum dibuat)

// Route Pelaksanaan (belum dibuat)

// Route Evaluasi (belum dibuat)

// Route Pengendalian (belum dibuat)

// Route Peningkatan (belum dibuat)

// ==============================
// 404 NOT FOUND
// ==============================

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Endpoint tidak ditemukan"
    });
});

// ==============================
// GLOBAL ERROR HANDLER
// ==============================

app.use((error, req, res, next) => {
    console.error("Server error:", error.message);

    if (res.headersSent) {
        return next(error);
    }

    const status = error.status === 400 ? 400 : 500;

    res.status(status).json({
        success: false,
        message: status === 400
            ? "Format permintaan tidak valid"
            : "Terjadi kesalahan pada server"
    });
});

// ==============================
// START SERVER
// ==============================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log("=================================");
    console.log("SIMUTU UIS BACKEND");
    console.log("=================================");
    console.log(`Server : http://localhost:${PORT}`);
    console.log(`Health : http://localhost:${PORT}/api/health`);
    console.log(`Login  : http://localhost:${PORT}/api/auth/login`);
    console.log("=================================");
});
