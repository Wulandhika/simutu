
const userService = require("../services/userService");
const { allowedRoles } = require("../services/authService");

// Validasi ID PostgreSQL BIGINT
function isValidId(value) {
    if (
        typeof value !== "string" &&
        !Number.isSafeInteger(value)
    ) {
        return false;
    }

    const id = String(value);

    return /^[1-9][0-9]{0,18}$/.test(id) &&
        BigInt(id) <= 9223372036854775807n;
}

// Penanganan error
function handleError(error, res) {
    if (error.code === "23505") {
        return res.status(409).json({
            success: false,
            message: "Email atau data unik sudah digunakan"
        });
    }

    if (error.code === "23503") {
        return res.status(400).json({
            success: false,
            message: "Unit atau program studi tidak ditemukan"
        });
    }

    if (error.status === 400) {
        return res.status(400).json({
            success: false,
            message: error.message
        });
    }

    console.error("User error:", error.code || "UNKNOWN");

    return res.status(500).json({
        success: false,
        message: "Terjadi kesalahan pada server"
    });
}

// ==============================
// GET ALL USERS
// ==============================

async function getAllUsers(req, res) {
    try {
        const users = await userService.getAllUsers();

        return res.status(200).json({
            success: true,
            message: "Data pengguna berhasil diambil",
            total: users.length,
            data: users
        });

    } catch (error) {
        return handleError(error, res);
    }
}

// ==============================
// GET USER BY ID
// ==============================

async function getUserById(req, res) {
    try {
        const { id } = req.params;

        if (!isValidId(id)) {
            return res.status(400).json({
                success: false,
                message: "ID pengguna tidak valid"
            });
        }

        const user = await userService.getUserById(id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "Pengguna tidak ditemukan"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Detail pengguna berhasil diambil",
            data: user
        });

    } catch (error) {
        return handleError(error, res);
    }
}

// ==============================
// GET ALL ROLES
// ==============================

async function getAllRoles(req, res) {
    try {
        const roles = await userService.getAllRoles();

        return res.status(200).json({
            success: true,
            message: "Data role berhasil diambil",
            total: roles.length,
            data: roles
        });

    } catch (error) {
        return handleError(error, res);
    }
}

// ==============================
// CREATE USER
// ==============================

async function createUser(req, res) {
    try {
        const {
            full_name,
            email,
            password,
            role,
            unit_id = null,
            program_id = null
        } = req.body || {};

        // Validasi nama
        if (
            typeof full_name !== "string" ||
            !full_name.trim() ||
            full_name.trim().length > 200
        ) {
            return res.status(400).json({
                success: false,
                message: "Nama lengkap tidak valid"
            });
        }

        // Validasi email
        if (
            typeof email !== "string" ||
            email.trim().length > 200 ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
        ) {
            return res.status(400).json({
                success: false,
                message: "Format email tidak valid"
            });
        }

        // Validasi password
        if (
            typeof password !== "string" ||
            password.length < 12 ||
            Buffer.byteLength(password, "utf8") > 72
        ) {
            return res.status(400).json({
                success: false,
                message: "Password minimal 12 karakter dan maksimal 72 byte"
            });
        }

        // Validasi role internal
        if (!allowedRoles.includes(role)) {
            return res.status(400).json({
                success: false,
                message: "Role tidak diperbolehkan"
            });
        }

        // Validasi unit dan program studi
        if (
            (unit_id !== null && !isValidId(unit_id)) ||
            (program_id !== null && !isValidId(program_id))
        ) {
            return res.status(400).json({
                success: false,
                message: "ID unit atau program studi tidak valid"
            });
        }

        const newUser = await userService.createUser({
            full_name: full_name.trim(),
            email: email.trim().toLowerCase(),
            password,
            role,
            unit_id,
            program_id
        });

        return res.status(201).json({
            success: true,
            message: "Akun pengguna berhasil dibuat",
            data: newUser
        });

    } catch (error) {
        return handleError(error, res);
    }
}

module.exports = {
    getAllUsers,
    getUserById,
    getAllRoles,
    createUser
};
