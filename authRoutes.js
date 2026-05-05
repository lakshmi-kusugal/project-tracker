import express from "express";

const router = express.Router();

// ✅ REGISTER ROUTE
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // simple validation
    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields required" });
    }

    // temporary success response (no DB yet)
    res.status(201).json({ message: "User registered successfully" });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ✅ LOGIN ROUTE
router.post("/login", async (req, res) => {
  res.json({ message: "Login API working" });
});

export default router;