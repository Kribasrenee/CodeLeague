// src/components/admin/AdminDashboard.jsx
import React, { useEffect, useState } from 'react';
import {
  Users,
  Code,
  Trophy,
  TrendingUp,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from 'recharts';
import AdminStudents from './AdminStudents';

export const AdminDashboard = () => {
  const [stats, setStats] = useState({});
  const [departmentData, setDepartmentData] = useState([]);
  const [submissionTrends, setSubmissionTrends] = useState([]);
  const [recentActivity, setRecentActivity] = useState([]);
  const [loading, setLoading] = useState(true);

  const departments = [
    { _id: 'II-IS', name: 'II - IS', code: 'II-IS' },
    { _id: 'II - CSD', name: 'II - CSD ', code: 'II - CSD' },
    { _id: 'II - SS', name: 'II - SS', code: 'II - SS' },
  ];

  useEffect(() => {
    // ✅ Sample Dashboard Data
    const sampleStats = {
      totalStudents: 180,
      totalProblems: 25,
      activeCompetitions: 3,
      totalSubmissions: 450,
    };

    const sampleDepartmentData = [
      { code: 'II-IS', totalPoints: 1200 },
      { code: 'II - CSD', totalPoints: 900 },
      { code: 'II - SS', totalPoints: 700 },
    ];

    const sampleSubmissionTrends = [
      { date: '2025-09-04', submissions: 40 },
      { date: '2025-09-05', submissions: 55 },
      { date: '2025-09-06', submissions: 60 },
      { date: '2025-09-07', submissions: 80 },
      { date: '2025-09-08', submissions: 75 },
      { date: '2025-09-09', submissions: 90 },
      { date: '2025-09-10', submissions: 100 },
    ];

    const sampleRecentActivity = [
      { id: 1, studentName: 'Janani.C.V', problemTitle: 'Array Sum', status: 'accepted', createdAt: '2025-09-10T09:20:00' },
      { id: 2, studentName: 'jeevananthamp', problemTitle: 'String Reverse', status: 'wrong_answer', createdAt: '2025-09-10T10:15:00' },
      { id: 3, studentName: 'K. C. JOHISHKUMAR', problemTitle: 'Binary Search', status: 'pending', createdAt: '2025-09-10T11:00:00' },
    ];

    setStats(sampleStats);
    setDepartmentData(sampleDepartmentData);
    setSubmissionTrends(sampleSubmissionTrends);
    setRecentActivity(sampleRecentActivity);
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm flex items-center justify-between">
        <div>
         
             <h1 className="text-2xl font-bold text-gray-900 mb-2">Welcome Admin</h1>

          <p className="text-gray-600">Sample report of students, departments, and submissions</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Submission Trends */}
        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Submission Trends (Last 7 Days)
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={submissionTrends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="submissions" stroke="#22c55e" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Department Rankings */}
        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Department Rankings
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={departmentData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="code" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="totalPoints" fill="#22c55e" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
        <div className="space-y-4">
          {recentActivity.map((activity) => (
            <div key={activity.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div
                  className={`w-3 h-3 rounded-full ${
                    activity.status === 'accepted'
                      ? 'bg-green-500'
                      : activity.status === 'wrong_answer'
                      ? 'bg-red-500'
                      : 'bg-yellow-500'
                  }`}
                ></div>
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    {activity.studentName} submitted {activity.problemTitle}
                  </p>
                  <p className="text-xs text-gray-500">
                    {new Date(activity.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>
              <span
                className={`px-2 py-1 rounded-full text-xs font-medium ${
                  activity.status === 'accepted'
                    ? 'bg-green-100 text-green-800'
                    : activity.status === 'wrong_answer'
                    ? 'bg-red-100 text-red-800'
                    : 'bg-yellow-100 text-yellow-800'
                }`}
              >
                {activity.status.replace('_', ' ')}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Students Table */}
      <AdminStudents departments={departments} />
    </div>
  );
};

export default AdminDashboard;
