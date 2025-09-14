import React, { useState } from 'react';
import { UserPlus, Building } from 'lucide-react';

export const RegisterForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    rollNo: '',
    deptId: 'ct-ug', // default department
    class: '',        // student class like CSD, IS, SS
    githubHandle: '',
    codeforcesHandle: '',
  });

  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  // Static departments
  const departments = [
    { _id: 'ct-ug', name: 'Computer Technology UG', code: 'CT' },
    { _id: 'it', name: 'Information Technology', code: 'IT' },
    { _id: 'ece', name: 'Electronics & Communication', code: 'ECE' },
    { _id: 'mech', name: 'Mechanical Engineering', code: 'MECH' },
  ];

  // Static classes
  const classes = [
    { code: 'CSD', name: 'Computer Science Department' },
    { code: 'IS', name: 'Information Systems' },
    { code: 'SS', name: 'Software Systems' },
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!formData.name || !formData.email || !formData.password || !formData.rollNo || !formData.deptId || !formData.class) {
      setError('Please fill in all required fields');
      return;
    }

    setSuccess('Account created successfully! (No backend used)');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="max-w-md w-full space-y-6 bg-white p-6 rounded-lg shadow">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 flex items-center justify-center rounded-full bg-green-100">
            <UserPlus className="h-6 w-6 text-green-600" />
          </div>
          <h2 className="mt-4 text-2xl font-bold">Register</h2>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>
          {error && <div className="text-red-600">{error}</div>}
          {success && <div className="text-green-600">{success}</div>}

          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Full Name"
            className="w-full p-3 border rounded"
          />
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email"
            className="w-full p-3 border rounded"
          />
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Password"
            className="w-full p-3 border rounded"
          />
          <input
            type="text"
            name="rollNo"
            value={formData.rollNo}
            onChange={handleChange}
            placeholder="Roll Number"
            className="w-full p-3 border rounded"
          />

          {/* Department Dropdown */}
          <div className="relative">
            <Building className="absolute left-3 top-3 h-4 w-4 text-gray-400 pointer-events-none" />
            <select
              name="deptId"
              value={formData.deptId}
              onChange={handleChange}
              required
              className="appearance-none w-full px-10 py-3 border rounded bg-white"
            >
              {departments.map((dept) => (
                <option key={dept._id} value={dept._id}>
                  {dept.name} ({dept.code})
                </option>
              ))}
            </select>
          </div>

          {/* Class Dropdown */}
          <div className="mt-3">
            <select
              name="class"
              value={formData.class}
              onChange={handleChange}
              required
              className="appearance-none w-full px-3 py-3 border rounded bg-white"
            >
              <option value="">Select Class</option>
              {classes.map((cls) => (
                <option key={cls.code} value={cls.code}>
                  {cls.name} ({cls.code})
                </option>
              ))}
            </select>
          </div>

          <input
            type="text"
            name="githubHandle"
            value={formData.githubHandle}
            onChange={handleChange}
            placeholder="GitHub Handle"
            className="w-full p-3 border rounded"
          />
          <input
            type="text"
            name="codeforcesHandle"
            value={formData.codeforcesHandle}
            onChange={handleChange}
            placeholder="Codeforces Handle"
            className="w-full p-3 border rounded"
          />

          <button
            type="submit"
            className="w-full p-3 bg-green-600 text-white rounded hover:bg-green-700"
          >
            Register
          </button>
        </form>
      </div>
    </div>
  );
};
