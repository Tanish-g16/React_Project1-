const db = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// ================= REGISTER =================

const registerUser = async (req, res) => {
  try {
    const { full_name, email, phone, password } = req.body;

    if (!full_name || !email || !phone || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required."
      });
    }

    // Check existing user
    db.query(
      "SELECT * FROM users WHERE email = ? OR phone = ?",
      [email, phone],
      async (err, result) => {
        if (err) {
          return res.status(500).json({
            success: false,
            message: err.message
          });
        }

        if (result.length > 0) {
          return res.status(400).json({
            success: false,
            message: "User already exists."
          });
        }

        // Encrypt password
        const hashedPassword = await bcrypt.hash(password, 10);

        db.query(
          "INSERT INTO users(full_name,email,phone,password) VALUES(?,?,?,?)",
          [full_name, email, phone, hashedPassword],
          (err) => {
            if (err) {
              return res.status(500).json({
                success: false,
                message: err.message
              });
            }

            res.status(201).json({
              success: true,
              message: "Registration Successful"
            });
          }
        );
      }
    );
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ================= LOGIN =================

const loginUser = (req, res) => {
  const { email, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE email = ?",
    [email],
    async (err, result) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: err.message
        });
      }

      if (result.length === 0) {
        return res.status(404).json({
          success: false,
          message: "User not found."
        });
      }

      const user = result[0];

      const match = await bcrypt.compare(password, user.password);

      if (!match) {
        return res.status(401).json({
          success: false,
          message: "Invalid password."
        });
      }

      const token = jwt.sign(
        {
          id: user.id,
          email: user.email,
          role: user.role
        },
        process.env.JWT_SECRET,
        {
          expiresIn: "7d"
        }
      );

      res.json({
        success: true,
        token,
        user: {
          id: user.id,
          full_name: user.full_name,
          email: user.email,
          role: user.role
        }
      });
    }
  );
};

module.exports = {
  registerUser,
  loginUser
};