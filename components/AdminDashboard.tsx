
import React, { useState, useEffect } from 'react';
import { ArrowLeft, Download, Trash2, Users, Database, ShieldAlert } from 'lucide-react';

interface AdminDashboardProps {
  onBack: () => void;
  onGoHome: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ onBack, onGoHome }) => {
  const [users, setUsers] = useState<any[]>([]);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = () => {
    const registry = localStorage.getItem('prepify_users_registry');
    setUsers(registry ? JSON.parse(registry) : []);
  };

  const deleteUser = (email: string) => {
    if (confirm(`Are you sure you want to delete user ${email}?`)) {
      const updated = users.filter(u => u.email !== email);
      localStorage.setItem('prepify_users_registry', JSON.stringify(updated));
      setUsers(updated);
    }
  };

  const downloadCSV = () => {
    if (users.length === 0) return;
    
    const headers = ["Full Name", "Email", "Plan", "Signup Date"];
    const rows = users.map(u => [u.name, u.email, u.plan, u.signupDate]);
    
    let csvContent = "data:text/csv;charset=utf-8," 
      + headers.join(",") + "\n"
      + rows.map(r => r.join(",")).join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `prepify_users_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-8 md:p-12 animate-entrance">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-6">
              <button onClick={onBack} className="flex items-center gap-2 text-indigo-600 font-bold hover:-translate-x-1 transition-transform">
                <ArrowLeft size={18} />
                Exit Admin Mode
              </button>
              <button 
                onClick={onGoHome}
                className="text-2xl font-black text-indigo-600 tracking-tighter hover:opacity-80 transition-opacity"
              >
                PREPIFY
              </button>
            </div>
            <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight flex items-center gap-4">
              <ShieldAlert className="text-indigo-600" size={36} />
              Secret Admin Dashboard
            </h1>
          </div>

          <button 
            onClick={downloadCSV}
            className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-2xl font-bold hover:bg-indigo-700 shadow-xl shadow-indigo-100 transition-all active:scale-95"
          >
            <Download size={20} />
            Download CSV
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm flex items-center gap-6">
            <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600"><Users size={28} /></div>
            <div>
              <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Total Users</p>
              <p className="text-3xl font-extrabold text-slate-900">{users.length}</p>
            </div>
          </div>
          <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm flex items-center gap-6">
            <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600"><Database size={28} /></div>
            <div>
              <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Database</p>
              <p className="text-3xl font-extrabold text-slate-900">LocalSync</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-[40px] shadow-2xl border border-slate-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100 text-[10px] font-extrabold text-slate-400 uppercase tracking-[0.2em]">
                  <th className="px-8 py-6">Full Name</th>
                  <th className="px-8 py-6">Email Address</th>
                  <th className="px-8 py-6">Plan</th>
                  <th className="px-8 py-6">Signup Date</th>
                  <th className="px-8 py-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 text-sm">
                {users.length > 0 ? users.map((u, i) => (
                  <tr key={u.email} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-8 py-5 font-bold text-slate-900">{u.name}</td>
                    <td className="px-8 py-5 text-slate-500">{u.email}</td>
                    <td className="px-8 py-5">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${
                        u.plan === 'Pro' ? 'bg-indigo-50 text-indigo-600' : 'bg-slate-100 text-slate-400'
                      }`}>
                        {u.plan}
                      </span>
                    </td>
                    <td className="px-8 py-5 text-slate-400">{u.signupDate}</td>
                    <td className="px-8 py-5 text-right">
                      <button 
                        onClick={() => deleteUser(u.email)}
                        className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan={5} className="px-8 py-20 text-center">
                      <div className="flex flex-col items-center gap-4">
                        <Database size={48} className="text-slate-200" />
                        <p className="text-slate-400 font-bold">No registered users found in LocalStorage.</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
