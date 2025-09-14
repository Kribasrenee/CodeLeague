// src/components/admin/AdminCompetitions.jsx
import React, { useState, useEffect } from 'react';

const BACKEND_URL = 'http://localhost:5000/api/competitions'; // backend URL

const AdminCompetitions = () => {
  const [competitions, setCompetitions] = useState([]);
  const [title, setTitle] = useState('');
  const [dept, setDept] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const departments = [
    { _id: 'ct-ug', name: 'CT UG', code: 'CT' },
    { _id: 'csd', name: 'CSD', code: 'CSD' },
    { _id: 'is', name: 'IS', code: 'IS' },
    { _id: 'ss', name: 'SS', code: 'SS' },
  ];

  useEffect(() => {
    fetchCompetitions();
  }, []);

  const fetchCompetitions = async () => {
    try {
      const res = await fetch(BACKEND_URL);
      if (!res.ok) throw new Error('Failed to fetch competitions');
      const data = await res.json();
      setCompetitions(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddCompetition = async () => {
    if (!title || !dept || !startDate || !endDate) return;

    try {
      const res = await fetch(BACKEND_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, dept, startDate, endDate }),
      });
      if (!res.ok) throw new Error('Failed to add competition');
      const newComp = await res.json();
      setCompetitions([...competitions, newComp]);
      setTitle('');
      setDept('');
      setStartDate('');
      setEndDate('');
    } catch (err) {
      console.error(err);
    }
  };

  // ✅ Delete competition
  const handleDeleteCompetition = async (id) => {
    if (!window.confirm('Are you sure you want to delete this competition?')) return;

    try {
      const res = await fetch(`${BACKEND_URL}/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete competition');
      // Remove from state
      setCompetitions(competitions.filter(c => c._id !== id));
    } catch (err) {
      console.error(err);
      alert('Error deleting competition');
    }
  };

  const getTimeLeft = (end) => {
    const now = new Date();
    const endDate = new Date(end);
    const diff = endDate - now;

    if (diff <= 0) return 'Ended';

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);

    if (days > 0) return `${days}d ${hours}h left`;
    if (hours > 0) return `${hours}h ${minutes}m left`;
    return `${minutes}m left`;
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Manage Competitions</h1>

      {/* Add Competition Form */}
      <div className="flex flex-col md:flex-row gap-3 md:items-end">
        <input
          type="text"
          placeholder="Competition Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border p-2 rounded flex-1"
        />
        <select
          value={dept}
          onChange={(e) => setDept(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="">Select Department</option>
          {departments.map((d) => (
            <option key={d._id} value={d.code}>
              {d.name}
            </option>
          ))}
        </select>
        <input
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          className="border p-2 rounded"
        />
        <input
          type="date"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
          className="border p-2 rounded"
        />
        <button
          onClick={handleAddCompetition}
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
        >
          Add
        </button>
      </div>

      {/* Competitions List */}
      <div className="grid md:grid-cols-2 gap-4">
        {competitions.map((c) => (
          <div
            key={c._id}
            className="bg-white p-4 rounded-lg shadow border flex flex-col justify-between hover:shadow-lg transition"
          >
            <div>
              <h2 className="text-lg font-semibold text-gray-800">{c.title}</h2>
              <p className="text-sm text-gray-500">Dept: {c.dept}</p>
              <p className="text-xs text-gray-500">
                {new Date(c.startDate).toLocaleDateString()} -{' '}
                {new Date(c.endDate).toLocaleDateString()}
              </p>
            </div>
            <div className="mt-2 flex justify-between items-center">
              <span
                className={`px-3 py-1 rounded-full text-xs font-medium ${
                  new Date(c.endDate) - new Date() <= 0
                    ? 'bg-gray-200 text-gray-600'
                    : 'bg-green-100 text-green-800'
                }`}
              >
                {getTimeLeft(c.endDate)}
              </span>
              <button
                onClick={() => handleDeleteCompetition(c._id)}
                className="text-red-500 text-sm px-2 py-1 rounded hover:bg-red-100"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminCompetitions;
