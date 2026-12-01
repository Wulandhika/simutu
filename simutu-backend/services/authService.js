
const pool = require("../config/database");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// Role yang diperbolehkan mengakses sistem
const allowedRoles = [
  "super_admin",
  "rektor",
  "kepala_lpmi",
  "auditor",
  "dekan",
  "kaprodi",
  "kepala_unit",
];

// Mengambil data role pengguna
async function getUserRoles(userId) {
  const result = await pool.query(
    `SELECT r.role_name
     FROM roles r
     JOIN user_roles ur ON r.id = ur.role_id
     WHERE ur.user_id = $1`,
    [userId]
  );

  return result.rows
    .map(row => row.role_name)
    .filter(role => allowedRoles.includes(role));
}

// Proses login
async function login(email, password) {
  const result = await pool.query(
    `SELECT id, full_name, email,
            password_hash, is_active,
            unit_id, program_id
     FROM users
     WHERE email = $1`,
    [email]
  );

  if (result.rows.length === 0) {
    return null;
  }

  const user = result.rows[0];

  // Periksa password
  const passwordValid = await bcrypt.compare(
    password,
    user.password_hash
  );

  if (!passwordValid || !user.is_active) {
    return null;
  }

  const roles = await getUserRoles(user.id);

  // Pengguna tanpa role internal ditolak
  if (roles.length === 0) {
    return null;
  }

  // Membuat JWT token
  const token = jwt.sign(
    {
      sub: String(user.id)
    },
    process.env.JWT_SECRET,
    {
      algorithm: "HS256",
      expiresIn: "8h"
    }
  );

  return {
    token,
    user: {
      id: user.id,
      full_name: user.full_name,
      email: user.email,
      unit_id: user.unit_id,
      program_id: user.program_id,
      roles
    }
  };
}

module.exports = {
    login,
    getUserRoles,
    allowedRoles
};
