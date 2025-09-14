const db = require("../db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const upload = require("../middleware/fileupload");

// register
const register = async (req, res) => {
  try {
    const { username, password, email, contact } = req.body;
    const profile_image = req.file ? `/uploads/${req.file.filename}` : null;

    if (!username || !email || !password) {
      return res
        .status(400)
        .json({ message: "Username, Email, and password are required" });
    }

    // check if user or email already exists
    const [existingUser] = await db.query(
      "SELECT * FROM users WHERE username=? or email=?",
      [username, email]
    );

    if (existingUser.length > 0) {
      return res
        .status(400)
        .json({ message: "Username or email already exists" });
    }

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // insert into db
    const sql =
      "INSERT INTO users(username,email,contact,password,profile_image) VALUES(?,?,?,?,?)";
    await db.query(sql, [
      username,
      email,
      contact || null,
      hashedPassword,
      profile_image,
    ]);

    res.status(201).json({ message: "User Registered Successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// login
const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    const [users] = await db.query(
      "SELECT * FROM users WHERE username=? or email=?",
      [username, username]
    );

    if (users.length === 0) {
      return res.status(400).json({ message: "Invalid user" });
    }

    const user = users[0];
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid password" });
    }

    // generate token
    const token = jwt.sign(
      { id: user.id },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES }
    );

    res.cookie("token", token, {
      httpOnly: true,
      expires: new Date(
        Date.now() + process.env.COOKIE_EXPIRES * 24 * 60 * 60 * 1000
      ),
    });

    res.json({ message: "login successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// get current user
const getCurrentUser = async (req, res) => {
  try {
    const user_id = req.user.id;
    const [users] = await db.query(
      "SELECT id,username,email,contact,profile_image FROM users WHERE id=?",
      [user_id]
    );

    if (users.length === 0) {
      return res.status(404).json({ message: "User Not Found" });
    }

    res.json(users[0]);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// update profile image
const uploadProfileImage = async (req, res) => {
  try {
    const user_id = req.user.id;
    const profile_image = req.file ? `/uploads/${req.file.filename}` : null;

    const [result] = await db.query(
      "UPDATE users SET profile_image=? WHERE id=?",
      [profile_image, user_id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "User Not Found" });
    }

    res.json({ message: "Profile image uploaded", profile_image });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// logout
const logout = (req, res) => {
  try {
    res.clearCookie("token");
    res.json({ message: "Logout Successful" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = {
  register,
  login,
  getCurrentUser,
  uploadProfileImage,
  logout,
};
