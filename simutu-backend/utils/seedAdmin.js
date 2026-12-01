require("dotenv").config();

const bcrypt = require("bcrypt");
const pool = require("../config/database");

async function seedAdmin() {
  let client;

  try {
    const fullName = "Administrator SIMUTU UIS";
    const email = "admin@uis.ac.id";
    const password = process.env.ADMIN_PASSWORD;

    if (
      !password ||
      password.length < 12 ||
      Buffer.byteLength(password, "utf8") > 72
    ) {
      throw new Error("Password admin tidak memenuhi syarat");
    }

    client = await pool.connect();

    await client.query("BEGIN");

    const existingUser = await client.query(
      "SELECT id FROM users WHERE email = $1",
      [email]
    );

    if (existingUser.rows.length > 0) {
      await client.query("ROLLBACK");
      console.log("Akun admin sudah tersedia.");
      return;
    }

    const role = await client.query(
      "SELECT id FROM roles WHERE role_name = $1",
      ["super_admin"]
    );

    if (role.rows.length === 0) {
      throw new Error("Role super_admin tidak ditemukan");
    }

    const passwordHash = await bcrypt.hash(password, 12);

    const result = await client.query(
      `INSERT INTO users
       (full_name, email, password_hash, is_active)
       VALUES ($1, $2, $3, TRUE)
       RETURNING id`,
      [fullName, email, passwordHash]
    );

    await client.query(
      `INSERT INTO user_roles (user_id, role_id)
       VALUES ($1, $2)`,
      [result.rows[0].id, role.rows[0].id]
    );

    await client.query("COMMIT");

    console.log("Super Admin berhasil dibuat!");
    console.log("Email:", email);
    console.log("Role: super_admin");

  } catch (error) {
    if (client) {
      await client.query("ROLLBACK");
    }

    console.error("ERROR:", error.message);
    process.exitCode = 1;

  } finally {
    if (client) {
      client.release();
    }

    await pool.end();
  }
}

seedAdmin();