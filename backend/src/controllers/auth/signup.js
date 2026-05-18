import User from "../../models/User.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const signup = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      phone,
      avatar,
      role,
      specialization,
    } = req.body;

    // 1️⃣ Required fields
    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Name, email, and password are required",
      });
    }

    // 2️⃣ Check duplicate user
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "User already exists with this email",
      });
    }

    // 3️⃣ Role security
    const allowedRoles = ["patient", "doctor", "receptionist"];
    let userRole = "patient";

    if (role && allowedRoles.includes(role)) {
      userRole = role;
    }

    if (role === "admin") {
      return res.status(403).json({
        message: "Admin cannot be created from signup",
      });
    }

    // 4️⃣ Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 5️⃣ Create user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      phone,
      avatar,
      role: userRole,
      specialization: role === "doctor" ? specialization : undefined,
    });

    // 6️⃣ Create JWT
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    // 7️⃣ Remove password
    const newUser = await User.findById(user._id).select("-password");

    // 8️⃣ Set cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: false, // true in production (HTTPS)
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    // 9️⃣ Response
    return res.status(201).json({
      message: "Signup successful",
      user: newUser,
      token,
    });

  } catch (error) {
    return res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

export default signup;