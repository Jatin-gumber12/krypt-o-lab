require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const app = express();

// ================= CONFIG =================

const PORT = 5000;
const JWT_SECRET = "kryptolab_secret";

// ================= MIDDLEWARE =================

app.use(cors());
app.use(express.json());

// ================= MONGODB =================

const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
  console.error("❌ MONGO_URI is not defined in .env");
  process.exit(1);
}

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB Connected");
  })
  .catch((err) => {
    console.error("❌ MongoDB Error:", err.message);
  });

// ================= USER SCHEMA =================

const UserSchema = new mongoose.Schema({
  username: {
    type: String,
    unique: true,
    required: true,
  },

  password: {
    type: String,
    required: true,
  },

  progress: {
    type: Object,
    default: {},
  },

  percentage: {
    type: Number,
    default: 0,
  },

  badges: {
    type: [String],
    default: [],
  },
});

const User = mongoose.model("User", UserSchema);

// ================= BADGES =================

const getBadges = (percentage) => {
  const badges = [];

  if (percentage >= 20) {
    badges.push("Beginner");
  }

  if (percentage >= 50) {
    badges.push("Intermediate");
  }

  if (percentage >= 80) {
    badges.push("Advanced");
  }

  if (percentage === 100) {
    badges.push("Master");
  }

  return badges;
};

// ================= AUTH MIDDLEWARE =================

const auth = (req, res, next) => {
  let token = req.headers.authorization;

  if (!token) {
    return res.status(401).json({
      error: "No token",
    });
  }

  // Support:
  // Authorization: Bearer <token>
  if (token.startsWith("Bearer ")) {
    token = token.substring(7);
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);

    req.user = decoded;

    next();
  } catch (err) {
    return res.status(401).json({
      error: "Invalid token",
    });
  }
};

// ================= SIGNUP =================

app.post("/signup", async (req, res) => {
  try {
    const { username, password } = req.body;

    // Validation
    if (!username || !password) {
      return res.status(400).json({
        error: "Missing fields",
      });
    }

    // Check existing user
    const existing = await User.findOne({
      username,
    });

    if (existing) {
      return res.status(400).json({
        error: "User already exists",
      });
    }

    // Hash password
    const hashed = await bcrypt.hash(password, 10);

    // Create user
    const user = new User({
      username,
      password: hashed,
      progress: {},
      percentage: 0,
      badges: [],
    });

    await user.save();

    res.json({
      message: "Signup successful",
    });
  } catch (err) {
    console.error("❌ Signup Error:", err);

    res.status(500).json({
      error: "Server error",
    });
  }
});

// ================= LOGIN =================

app.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    // Validation
    if (!username || !password) {
      return res.status(400).json({
        error: "Missing fields",
      });
    }

    // Find user
    const user = await User.findOne({
      username,
    });

    if (!user) {
      return res.status(400).json({
        error: "User not found",
      });
    }

    // Check password
    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      return res.status(400).json({
        error: "Wrong password",
      });
    }

    // Create JWT
    const token = jwt.sign(
      {
        username,
      },
      JWT_SECRET,
      {
        expiresIn: "1d",
      }
    );

    res.json({
      token,
    });
  } catch (err) {
    console.error("❌ Login Error:", err);

    res.status(500).json({
      error: "Server error",
    });
  }
});

// ================= SAVE PROGRESS =================

app.post(
  "/save-progress",
  auth,
  async (req, res) => {
    try {
      const { progress } = req.body;
      const username = req.user.username;

      if (!progress || typeof progress !== "object") {
        return res.status(400).json({
          error: "Invalid progress data",
        });
      }

      const TOTAL_TOPICS = 9;

      const completed = Object.values(progress).filter(
        Boolean
      ).length;

      const percentage = Math.min(
        100,
        Math.round(
          (completed / TOTAL_TOPICS) * 100
        )
      );

      const badges = getBadges(percentage);

      const user =
        await User.findOneAndUpdate(
          { username },
          {
            progress,
            percentage,
            badges,
          },
          {
            new: true,
          }
        );

      if (!user) {
        return res.status(404).json({
          error: "User not found",
        });
      }

      res.json(user);
    } catch (err) {
      console.error(
        "❌ Save Progress Error:",
        err
      );

      res.status(500).json({
        error: "Server error",
      });
    }
  }
);

// ================= GET PROGRESS =================

app.get(
  "/progress",
  auth,
  async (req, res) => {
    try {
      const user =
        await User.findOne({
          username:
            req.user.username,
        });

      if (!user) {
        return res.status(404).json({
          error: "User not found",
        });
      }

      res.json(user);
    } catch (err) {
      console.error(
        "❌ Fetch Progress Error:",
        err
      );

      res.status(500).json({
        error: "Server error",
      });
    }
  }
);

// ================= ROOT =================

app.get("/", (req, res) => {
  res.send("🚀 Krypt-O-Lab Backend Running");
});

// ================= SERVER =================

app.listen(PORT, () => {
  console.log(
    `🚀 Server running on port ${PORT}`
  );
});