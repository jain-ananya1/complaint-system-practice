'use client';

import { useState } from 'react';
import { Users, FileText, TrendingUp, AlertCircle, CheckCircle, Clock } from 'lucide-react';

interface User {
  id: string;
  name: string;
  email: string;
}

interface Complaint {
  id: number;
  title: string;
  description: string;
  status: string;
  user_id: number;
  created_at: string;
}

export default function ComplaintDashboard() {
  const [users, setUsers] = useState<User[]>([]);
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [userForm, setUserForm] = useState({ name: '', email: '', password: '' });
  const [complaintForm, setComplaintForm] = useState({ title: '', description: '', user_id: '' });
  const [userStatus, setUserStatus] = useState('');
  const [complaintStatus, setComplaintStatus] = useState('');
  const [loading, setLoading] = useState(false);

  const API_BASE = 'http://127.0.0.1:8000';

  // ---------------- USERS ----------------

  const handleCreateUser = async () => {
    if (!userForm.name || !userForm.email || !userForm.password) {
      setUserStatus('Please fill in all fields');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(
        `${API_BASE}/users/?name=${encodeURIComponent(userForm.name)}&email=${encodeURIComponent(
          userForm.email
        )}&password=${encodeURIComponent(userForm.password)}`,
        { method: 'POST' }
      );

      if (!res.ok) throw new Error('Failed to create user');

      const data = await res.json();
      setUsers([...users, data]);
      setUserStatus('✓ User created successfully');
      setUserForm({ name: '', email: '', password: '' });
      setTimeout(() => setUserStatus(''), 3000);
    } catch (err) {
      console.error(err);
      setUserStatus('✗ Error creating user');
    } finally {
      setLoading(false);
    }
  };

  // ---------------- COMPLAINTS ----------------

  const handleCreateComplaint = async () => {
    if (!complaintForm.title || !complaintForm.description || !complaintForm.user_id) {
      setComplaintStatus('Please fill in all fields');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(
        `${API_BASE}/complaints/?title=${encodeURIComponent(
          complaintForm.title
        )}&description=${encodeURIComponent(
          complaintForm.description
        )}&user_id=${encodeURIComponent(complaintForm.user_id)}`,
        { method: 'POST' }
      );

      if (!res.ok) throw new Error('Failed to submit complaint');

      await res.json();
      setComplaintStatus('✓ Complaint submitted successfully');
      setComplaintForm({ title: '', description: '', user_id: '' });
      setTimeout(() => setComplaintStatus(''), 3000);
    } catch (err) {
      console.error(err);
      setComplaintStatus('✗ Error submitting complaint');
    } finally {
      setLoading(false);
    }
  };

  const handleLoadComplaints = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/complaints/`);

      if (!res.ok) throw new Error('Failed to load complaints');

      const data = await res.json();

      if (!Array.isArray(data)) {
        throw new Error('API did not return an array');
      }

      setComplaints(data);
    } catch (err) {
      console.error('Error loading complaints:', err);
    } finally {
      setLoading(false);
    }
  };

  // ---------------- UI HELPERS ----------------

  const getStatusIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case 'open':
        return <Clock className="w-5 h-5 text-blue-500" />;
      case 'resolved':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'in progress':
        return <TrendingUp className="w-5 h-5 text-amber-500" />;
      default:
        return <AlertCircle className="w-5 h-5 text-slate-400" />;
    }
  };

  // ---------------- RENDER ----------------

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-slate-900">Complaint Manager</h1>
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <span className="hidden sm:inline">Total Complaints:</span>
              <span className="font-semibold text-slate-900">{complaints.length}</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 border border-slate-200 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 font-medium">Total Users</p>
                <p className="text-3xl font-bold text-slate-900 mt-2">{users.length}</p>
              </div>
              <Users className="w-12 h-12 text-blue-100" />
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 border border-slate-200 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 font-medium">Total Complaints</p>
                <p className="text-3xl font-bold text-slate-900 mt-2">{complaints.length}</p>
              </div>
              <FileText className="w-12 h-12 text-cyan-100" />
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 border border-slate-200 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 font-medium">Open</p>
                <p className="text-3xl font-bold text-slate-900 mt-2">
                  {complaints.filter(c => c.status.toLowerCase() === 'open').length}
                </p>
              </div>
              <Clock className="w-12 h-12 text-blue-100" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Create User */}
          <section className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              <Users className="w-5 h-5 text-blue-600" />
              Create New User
            </h2>

            <div className="space-y-4">
              <input
                type="text"
                placeholder="Full Name"
                value={userForm.name}
                onChange={e => setUserForm({ ...userForm, name: e.target.value })}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg"
              />
              <input
                type="email"
                placeholder="Email Address"
                value={userForm.email}
                onChange={e => setUserForm({ ...userForm, email: e.target.value })}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg"
              />
              <input
                type="password"
                placeholder="Password"
                value={userForm.password}
                onChange={e => setUserForm({ ...userForm, password: e.target.value })}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg"
              />

              <button
                onClick={handleCreateUser}
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-lg"
              >
                {loading ? 'Creating...' : 'Create User'}
              </button>

              {userStatus && (
                <div className="text-sm font-medium text-slate-700">{userStatus}</div>
              )}
            </div>
          </section>

          {/* Create Complaint */}
          <section className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-cyan-600" />
              Submit Complaint
            </h2>

            <div className="space-y-4">
              <input
                type="text"
                placeholder="Complaint Title"
                value={complaintForm.title}
                onChange={e =>
                  setComplaintForm({ ...complaintForm, title: e.target.value })
                }
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg"
              />
              <textarea
                placeholder="Description"
                value={complaintForm.description}
                onChange={e =>
                  setComplaintForm({ ...complaintForm, description: e.target.value })
                }
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg resize-none"
              />
              <input
                type="text"
                placeholder="User ID"
                value={complaintForm.user_id}
                onChange={e =>
                  setComplaintForm({ ...complaintForm, user_id: e.target.value })
                }
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg"
              />

              <button
                onClick={handleCreateComplaint}
                disabled={loading}
                className="w-full bg-cyan-600 hover:bg-cyan-700 text-white py-2.5 rounded-lg"
              >
                {loading ? 'Submitting...' : 'Submit Complaint'}
              </button>

              {complaintStatus && (
                <div className="text-sm font-medium text-slate-700">
                  {complaintStatus}
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Complaints Table */}
        <section className="mt-8 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-blue-600" />
              Recent Complaints
            </h2>
            <button
              type="button"
              onClick={handleLoadComplaints}
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg"
            >
              {loading ? 'Loading...' : 'Refresh'}
            </button>
          </div>

          {complaints.length === 0 ? (
            <div className="text-center py-12">
              <FileText className="w-16 h-16 text-slate-300 mx-auto mb-4" />
              <p className="text-slate-600 font-medium">No complaints yet</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50">
                    <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">
                      ID
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">
                      Title
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700 hidden sm:table-cell">
                      Description
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">
                      Status
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">
                      User ID
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {complaints.map(c => (
                    <tr
                      key={c.id}
                      className="border-b border-slate-200 hover:bg-slate-50"
                    >
                      <td className="px-4 py-3 text-sm text-slate-600 font-mono">
                        {c.id}
                      </td>
                      <td className="px-4 py-3 text-sm font-medium text-slate-900">
                        {c.title}
                      </td>
                      <td className="px-4 py-3 text-sm text-slate-600 hidden sm:table-cell truncate max-w-xs">
                        {c.description}
                      </td>
                      <td className="px-4 py-3 text-sm">
                        <div className="flex items-center gap-2">
                          {getStatusIcon(c.status)}
                          <span className="capitalize text-slate-600">
                            {c.status}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-slate-600 font-mono">
                        {c.user_id}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
