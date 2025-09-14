import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import Admin from "./models/Admin.js";

const MONGO_URI = "mongodb://127.0.0.1:27017/myDatabase"; // direct URI

const seedAdmin = async () => {
  try {
    await mongoose.connect(MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✅ MongoDB connected");

    // check if admin already exists
    const existingAdmin = await Admin.findOne({ email: "admin@example.com" });
    if (existingAdmin) {
      console.log("⚠️ Admin already exists:", existingAdmin.email);
      return process.exit(0);
    }

    // hash the password
    const hashedPassword = await bcrypt.hash("123456", 10);

    // create new admin with all required details
    const admin = new Admin({
      name: "Super Admin",
      email: "admin@example.com",
      password: hashedPassword,
      employeeId: "EMP002",
      department: "CSE",
      institution: "My Institute",
      role: "admin",
    });

    await admin.save();
    console.log("🎉 Admin seeded successfully:", admin.email);
    process.exit(0);
  } catch (err) {
    console.error("❌ Error seeding admin:", err);
    process.exit(1);
  }
};

seedAdmin();
