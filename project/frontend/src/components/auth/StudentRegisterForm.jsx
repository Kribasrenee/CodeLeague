import React, { useState } from "react";
import {
  Mail,
  Lock,
  UserPlus,
  User,
  Hash,
  Building,
  Github,
  Code,
  ArrowLeft,
} from "lucide-react";

export const StudentRegisterForm = ({ onBack }) => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    name: "",
    rollNo: "",
    deptId: "",
    githubHandle: "",
    codeforcesHandle: "",
  });

  // Static departments
  const departments = [
    { _id: "cse", name: "Computer Science Engineering", code: "CSE" },
    { _id: "it", name: "Information Technology", code: "IT" },
    { _id: "ece", name: "Electronics & Communication", code: "ECE" },
    { _id: "mech", name: "Mechanical Engineering", code: "MECH" },
  ];

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.email ||
      !formData.password ||
      !formData.name ||
      !formData.rollNo ||
      !formData.deptId
    ) {
      setError("Please fill in all required fields");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters long");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      // Send data to backend
      const res = await fetch("http://localhost:5000/api/auth/student/register", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(formData),
});


      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Registration failed");
      }

      setSuccess("Registration successful! You can now sign in.");
      setFormData({
        email: "",
        password: "",
        confirmPassword: "",
        name: "",
        rollNo: "",
        deptId: "",
        githubHandle: "",
        codeforcesHandle: "",
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <button
            onClick={onBack}
            className="inline-flex items-center text-cyan-400 hover:text-cyan-300 mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to role selection
          </button>
          <div className="mx-auto h-12 w-12 flex items-center justify-center rounded-full bg-gradient-to-r from-cyan-400 to-green-400">
            <UserPlus className="h-6 w-6 text-gray-900" />
          </div>
          <h2 className="mt-6 text-3xl font-bold text-white">Join as Student</h2>
          <p className="mt-2 text-sm text-gray-300">
            Start your gamified coding journey
          </p>
        </div>

        <form
          className="mt-8 space-y-6 bg-gray-800 p-8 rounded-xl border border-gray-700"
          onSubmit={handleSubmit}
        >
          {error && (
            <div className="bg-red-900/50 border border-red-500 text-red-300 px-4 py-3 rounded-lg text-sm">
              {error}
            </div>
          )}
          {success && (
            <div className="bg-green-900/50 border border-green-500 text-green-300 px-4 py-3 rounded-lg text-sm">
              {success}
            </div>
          )}

          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-300">Full Name *</label>
            <div className="mt-1 relative">
              <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="appearance-none relative block w-full px-10 py-3 bg-gray-700 border border-gray-600 text-white rounded-lg"
                placeholder="Enter your full name"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-300">College Email *</label>
            <div className="mt-1 relative">
              <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="appearance-none relative block w-full px-10 py-3 bg-gray-700 border border-gray-600 text-white rounded-lg"
                placeholder="your.email@college.edu"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-300">Password *</label>
            <div className="mt-1 relative">
              <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <input
                type="password"
                name="password"
                required
                value={formData.password}
                onChange={handleChange}
                className="appearance-none relative block w-full px-10 py-3 bg-gray-700 border border-gray-600 text-white rounded-lg"
                placeholder="Enter a strong password"
              />
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-sm font-medium text-gray-300">Confirm Password *</label>
            <div className="mt-1 relative">
              <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <input
                type="password"
                name="confirmPassword"
                required
                value={formData.confirmPassword}
                onChange={handleChange}
                className="appearance-none relative block w-full px-10 py-3 bg-gray-700 border border-gray-600 text-white rounded-lg"
                placeholder="Confirm your password"
              />
            </div>
          </div>

          {/* Roll Number */}
          <div>
            <label className="block text-sm font-medium text-gray-300">Roll Number *</label>
            <div className="mt-1 relative">
              <Hash className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <input
                type="text"
                name="rollNo"
                required
                value={formData.rollNo}
                onChange={handleChange}
                className="appearance-none relative block w-full px-10 py-3 bg-gray-700 border border-gray-600 text-white rounded-lg"
                placeholder="e.g., 21CSE001"
              />
            </div>
          </div>

          {/* Department Dropdown */}
          <div>
            <label className="block text-sm font-medium text-gray-300">Department *</label>
            <div className="mt-1 relative">
              <Building className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <select
                name="deptId"
                required
                value={formData.deptId}
                onChange={handleChange}
                className="appearance-none relative block w-full px-10 py-3 bg-gray-700 border border-gray-600 text-white rounded-lg"
              >
                <option value="">Select Department</option>
                {departments.map((dept) => (
                  <option key={dept._id} value={dept._id}>
                    {dept.name} ({dept.code})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* GitHub */}
          <div>
            <label className="block text-sm font-medium text-gray-300">GitHub Handle (Optional)</label>
            <div className="mt-1 relative">
              <Github className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <input
                type="text"
                name="githubHandle"
                value={formData.githubHandle}
                onChange={handleChange}
                className="appearance-none relative block w-full px-10 py-3 bg-gray-700 border border-gray-600 text-white rounded-lg"
                placeholder="your-github-username"
              />
            </div>
          </div>

          {/* Codeforces */}
          <div>
            <label className="block text-sm font-medium text-gray-300">Codeforces Handle (Optional)</label>
            <div className="mt-1 relative">
              <Code className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <input
                type="text"
                name="codeforcesHandle"
                value={formData.codeforcesHandle}
                onChange={handleChange}
                className="appearance-none relative block w-full px-10 py-3 bg-gray-700 border border-gray-600 text-white rounded-lg"
                placeholder="your-codeforces-handle"
              />
            </div>
          </div>

          {/* Submit */}
          <div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-4 rounded-lg text-white bg-gradient-to-r from-cyan-500 to-green-500 hover:from-cyan-600 hover:to-green-600 disabled:opacity-50"
            >
              {loading ? "Creating Account..." : "Create Student Account"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
