// src/components/admin/AdminStudents.jsx
import React, { useEffect, useState } from 'react';
import axios from 'axios';

const AdminStudents = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedClass, setSelectedClass] = useState('B.Sc-IS'); // default filter

  useEffect(() => {
    fetchStudents(selectedClass);
  }, [selectedClass]);

  const fetchStudents = async (studentClass = '') => {
    setLoading(true);
    try {
      // Use full backend URL in development, relative URL works with Vite proxy
      const url =
        process.env.NODE_ENV === 'development'
          ? `http://localhost:5000/api/students?class=${encodeURIComponent(studentClass)}`
          : `/api/students?class=${encodeURIComponent(studentClass)}`;

      const res = await axios.get(url);
      setStudents(res.data || []);
    } catch (err) {
      console.error('Error fetching students:', err);
      setStudents([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Registered Students</h3>

        {/* Class filter */}
        <select
          value={selectedClass}
          onChange={(e) => setSelectedClass(e.target.value)}
          className="border rounded p-2"
        >
          <option value="B.Sc-IS">B.Sc-IS</option>
          <option value="BCA">BCA</option>
          <option value="MCA">MCA</option>
          {/* Add more classes as needed */}
        </select>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full table-auto">
          <thead>
            <tr className="bg-gray-100">
              <th className="px-4 py-2 text-left">Roll No</th>
              <th className="px-4 py-2 text-left">Name</th>
              <th className="px-4 py-2 text-left">Class</th>
              <th className="px-4 py-2 text-left">Year</th>
              <th className="px-4 py-2 text-left">Email</th>
              <th className="px-4 py-2 text-left">GitHub</th>
              <th className="px-4 py-2 text-left">Codeforces</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="7" className="text-center py-4">
                  Loading...
                </td>
              </tr>
            ) : students.length > 0 ? (
              students.map((student) => (
                <tr key={student._id} className="border-b">
                  <td className="px-4 py-2">{student.rollNo}</td>
                  <td className="px-4 py-2">{student.name}</td>
                  <td className="px-4 py-2">{student.class}</td>
                  <td className="px-4 py-2">{student.year}</td>
                  <td className="px-4 py-2">{student.email}</td>
                  <td className="px-4 py-2">{student.githubHandle || '-'}</td>
                  <td className="px-4 py-2">{student.codeforcesHandle || '-'}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="text-center py-4">
                  No students found for this class.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminStudents;
