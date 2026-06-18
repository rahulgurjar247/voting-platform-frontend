import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useElection } from '../context/ElectionContext';
import { FaPlus, FaUsers, FaVoteYea, FaChartPie, FaCog, FaEllipsisV, FaTimes, FaCrown, FaTrophy } from 'react-icons/fa';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip as ChartJSTooltip, Legend, ArcElement } from 'chart.js';
import { Line, Pie } from 'react-chartjs-2';
import { getVoters, deleteVoter, changePassword, registerUser } from '../api/authApi';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, ChartJSTooltip, Legend, ArcElement);

const AdminPanel = () => {
  const { user } = useAuth();
  const { elections, addElection, deleteElection, editElection } = useElection();
  
  const [activeTab, setActiveTab] = useState("overview");
  const [showModal, setShowModal] = useState(false);
  const [analyticsElection, setAnalyticsElection] = useState(null);

  // Edit Election States & Handlers
  const [editingElection, setEditingElection] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editFormData, setEditFormData] = useState({ title: "", startDate: "", endDate: "" });

  const handleOpenEdit = (election) => {
    setEditingElection(election);
    const format = (d) => new Date(d).toISOString().split('T')[0];
    setEditFormData({
      title: election.title,
      startDate: format(election.startDate),
      endDate: format(election.endDate)
    });
    setShowEditModal(true);
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    if (new Date(editFormData.endDate) < new Date(editFormData.startDate)) {
      alert("End date cannot be before start date");
      return;
    }
    const result = await editElection(editingElection.id || editingElection._id, editFormData);
    if (result.success) {
      alert("Election updated successfully!");
      setShowEditModal(false);
      setEditingElection(null);
    } else {
      alert(result.message || "Failed to update election");
    }
  };

  // Voters & Settings States
  const [voters, setVoters] = useState([]);
  const [votersLoading, setVotersLoading] = useState(false);
  const [showAddVoterModal, setShowAddVoterModal] = useState(false);
  const [newVoterData, setNewVoterData] = useState({ name: "", email: "", password: "" });
  const [passwordForm, setPasswordForm] = useState({ currentPassword: "", newPassword: "", confirmPassword: "" });
  const [passwordLoading, setPasswordLoading] = useState(false);

  const fetchVotersList = async () => {
    try {
      setVotersLoading(true);
      const res = await getVoters();
      if (res.success) {
        setVoters(res.voters);
      }
    } catch (err) {
      console.error("Failed to fetch voters", err);
    } finally {
      setVotersLoading(false);
    }
  };

  useEffect(() => {
    fetchVotersList();
  }, []);

  const handleAddVoter = async (e) => {
    e.preventDefault();
    try {
      const res = await registerUser(newVoterData);
      if (res.success) {
        alert("Voter registered successfully!");
        setNewVoterData({ name: "", email: "", password: "" });
        setShowAddVoterModal(false);
        fetchVotersList();
      } else {
        alert(res.message || "Failed to register voter");
      }
    } catch (err) {
      alert(err.response?.data?.message || "Failed to register voter");
    }
  };

  const handleDeleteVoter = async (id) => {
    if (window.confirm("Are you sure you want to delete this voter?")) {
      try {
        const res = await deleteVoter(id);
        if (res.success) {
          alert("Voter deleted successfully");
          fetchVotersList();
        } else {
          alert(res.message || "Failed to delete voter");
        }
      } catch (err) {
        alert(err.response?.data?.message || "Failed to delete voter");
      }
    }
  };

  const handlePasswordUpdate = async (e) => {
    e.preventDefault();
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      alert("New passwords do not match");
      return;
    }
    try {
      setPasswordLoading(true);
      const res = await changePassword({
        currentPassword: passwordForm.currentPassword,
        newPassword: passwordForm.newPassword
      });
      if (res.success) {
        alert("Password updated successfully!");
        setPasswordForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
      } else {
        alert(res.message || "Failed to update password");
      }
    } catch (err) {
      alert(err.response?.data?.message || "Failed to update password");
    } finally {
      setPasswordLoading(false);
    }
  };

  // Form data
  const [formData, setFormData] = useState({
    title: "",
    startDate: "",
    endDate: "",
    candidates: [{ name: "", imageFile: null }],
  });

  // Input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Candidate input
  const handleCandidateChange = (index, field, value) => {
    const updated = [...formData.candidates];
    updated[index][field] = value;
    setFormData({ ...formData, candidates: updated });
  };

  // Add candidate
  const addCandidateField = () => {
    setFormData({ ...formData, candidates: [...formData.candidates, { name: "", imageFile: null }] });
  };

  // Remove candidate
  const removeCandidate = (index) => {
    const updated = formData.candidates.filter((_, i) => i !== index);
    setFormData({ ...formData, candidates: updated.length > 0 ? updated : [{ name: "", imageFile: null }] });
  };

  // Handle Image Upload
  const handleImageChange = (index, e) => {
    const file = e.target.files[0];
    if (file) {
      const updated = [...formData.candidates];
      updated[index].imageFile = file;
      setFormData({ ...formData, candidates: updated });
    }
  };

  // Submit election
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (new Date(formData.endDate) < new Date(formData.startDate)) {
      alert("End date cannot be before start date");
      return;
    }

    const filteredCandidates = formData.candidates.filter(c => c.name.trim() !== "");

    if (filteredCandidates.length < 2) {
      alert("Minimum 2 candidates required");
      return;
    }

    const payload = new FormData();
    payload.append("title", formData.title);
    payload.append("startDate", formData.startDate);
    payload.append("endDate", formData.endDate);

    // Filter out the imageFile objects before stringifying candidates
    const candidatesCleaned = filteredCandidates.map(c => ({ name: c.name }));
    payload.append("candidates", JSON.stringify(candidatesCleaned));

    filteredCandidates.forEach((candidate, index) => {
      if (candidate.imageFile) {
        payload.append(`candidateImage_${index}`, candidate.imageFile);
      }
    });

    const result = await addElection(payload);

    if (!result.success) {
      alert(result.message);
      return;
    }

    setFormData({ title: "", startDate: "", endDate: "", candidates: [{ name: "", imageFile: null }] });
    setShowModal(false);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this election? This action cannot be undone.")) {
      const result = await deleteElection(id);
      if (!result.success) alert(result.message);
    }
  };

  const totalVotes = elections.reduce((acc, curr) => acc + (curr.totalVotes || 0), 0);
  const totalVoters = voters.length;

  
  const lineChartData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Votes Cast',
        data: [120, 190, 300, 250, 420, 350, 500],
        borderColor: 'rgb(8, 145, 178)',
        backgroundColor: 'rgba(8, 145, 178, 0.5)',
        tension: 0.4,
      },
    ],
  };

  const pieChartData = {
    labels: ['Active', 'Draft', 'Completed'],
    datasets: [
      {
        data: [
          elections.filter(e => e.status === 'Active').length,
          elections.filter(e => e.status === 'Draft').length,
          elections.filter(e => e.status === 'Completed').length,
        ],
        backgroundColor: [
          'rgba(16, 185, 129, 0.8)', // Success
          'rgba(234, 88, 12, 0.8)',  // Accent
          'rgba(107, 114, 128, 0.8)' // Gray
        ],
        borderWidth: 0,
      },
    ],
  };

  const renderOverview = () => (
    <div className="space-y-4">
      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-800 rounded-lg p-5 shadow-sm border border-slate-200 dark:border-slate-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-slate-500 uppercase tracking-wider dark:text-slate-400">Total Elections</p>
              <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{elections.length}</p>
            </div>
            <div className="w-10 h-10 bg-indigo-50 dark:bg-indigo-900/30 rounded-md flex items-center justify-center">
              <FaChartPie className="text-primary text-lg" />
            </div>
          </div>
          <div className="mt-3 text-xs text-emerald-600 dark:text-emerald-400 flex items-center">
            <span className="font-medium">+2</span>
            <span className="text-slate-500 dark:text-slate-400 ml-2">from last month</span>
          </div>
        </div>
        
        <div className="bg-white dark:bg-slate-800 rounded-lg p-5 shadow-sm border border-slate-200 dark:border-slate-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-slate-500 uppercase tracking-wider dark:text-slate-400">Active Elections</p>
              <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{elections.filter(e => e.status === 'Active').length}</p>
            </div>
            <div className="w-10 h-10 bg-emerald-50 dark:bg-emerald-900/30 rounded-md flex items-center justify-center">
              <FaVoteYea className="text-success text-lg" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-lg p-5 shadow-sm border border-slate-200 dark:border-slate-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-slate-500 uppercase tracking-wider dark:text-slate-400">Total Votes Cast</p>
              <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{totalVotes}</p>
            </div>
            <div className="w-10 h-10 bg-orange-50 dark:bg-orange-900/30 rounded-md flex items-center justify-center">
              <FaVoteYea className="text-accent text-lg" />
            </div>
          </div>
          <div className="mt-3 text-xs text-emerald-600 dark:text-emerald-400 flex items-center">
            <span className="font-medium">+15%</span>
            <span className="text-slate-500 dark:text-slate-400 ml-2">from last week</span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-lg p-5 shadow-sm border border-slate-200 dark:border-slate-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-slate-500 uppercase tracking-wider dark:text-slate-400">Registered Voters</p>
              <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{totalVoters}</p>
            </div>
            <div className="w-10 h-10 bg-purple-50 dark:bg-purple-900/30 rounded-md flex items-center justify-center">
              <FaUsers className="text-purple-500 text-lg" />
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-lg p-5 shadow-sm border border-slate-200 dark:border-slate-700">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4">Voting Activity (Last 7 Days)</h3>
          <div className="h-64">
            <Line data={lineChartData} options={{ maintainAspectRatio: false, plugins: { legend: { display: false } } }} />
          </div>
        </div>
        <div className="bg-white dark:bg-slate-800 rounded-lg p-5 shadow-sm border border-slate-200 dark:border-slate-700">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4">Elections by Status</h3>
          <div className="h-64 flex justify-center">
            <Pie data={pieChartData} options={{ maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } } }} />
          </div>
        </div>
      </div>

      {/* Recent Elections Table */}
      <div className="bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
        <div className="px-5 py-3 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">Recent Elections</h3>
          <button className="text-xs text-primary hover:text-primary-dark font-medium transition-colors">View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-700">
            <thead className="bg-slate-50 dark:bg-slate-800">
              <tr>
                <th className="px-5 py-2.5 text-left text-[10px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Election Name</th>
                <th className="px-5 py-2.5 text-left text-[10px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Status</th>
                <th className="px-5 py-2.5 text-left text-[10px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Start Date</th>
                <th className="px-5 py-2.5 text-left text-[10px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Votes</th>
                <th className="relative px-5 py-2.5"><span className="sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-slate-800 divide-y divide-slate-200 dark:divide-slate-700">
              {elections.map((election) => {
                const isEnded = new Date(election.endDate) < new Date();
                const displayStatus = (election.status === 'Completed' || isEnded) ? 'Completed' : election.status;
                
                return (
                  <tr key={election.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                    <td className="px-5 py-3 whitespace-nowrap">
                      <div className="text-sm font-medium text-slate-900 dark:text-white">{election.title}</div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">{election.type}</div>
                    </td>
                    <td className="px-5 py-3 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-[10px] leading-4 font-semibold rounded-md ${
                        displayStatus === 'Completed' ? 'bg-slate-100 border border-slate-200 text-slate-700' :
                        displayStatus === 'Draft' ? 'bg-orange-50 border border-orange-200 text-orange-700' :
                        'bg-emerald-50 border border-emerald-200 text-emerald-700'
                      }`}>
                        {displayStatus}
                      </span>
                    </td>
                    <td className="px-5 py-3 whitespace-nowrap text-xs text-slate-500 dark:text-slate-400">
                      {new Date(election.startDate).toLocaleDateString()}
                    </td>
                    <td className="px-5 py-3 whitespace-nowrap">
                      <div className="text-sm text-slate-900 dark:text-white">{election.totalVotes}</div>
                      <div className="text-[10px] text-slate-500 dark:text-slate-400">of {election.voterCount} ({Math.round(election.totalVotes/election.voterCount*100)||0}%)</div>
                    </td>
                    <td className="px-5 py-3 whitespace-nowrap text-right text-sm font-medium">
                      <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                        <FaEllipsisV />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderElections = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {elections.map((election) => {
          const isEnded = new Date(election.endDate) < new Date();
          const displayStatus = (election.status === 'Completed' || isEnded) ? 'Completed' : election.status;
          
          const sortedCandidates = [...election.candidates].sort((a, b) => (b.voteCount || 0) - (a.voteCount || 0));
          const topCandidate = sortedCandidates[0];
          const hasVotes = election.candidates.some(c => (c.voteCount || 0) > 0);
          const isTie = sortedCandidates.length > 1 && topCandidate.voteCount === sortedCandidates[1].voteCount && topCandidate.voteCount > 0;

          return (
            <div key={election.id} className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden flex flex-col justify-between hover:shadow-md transition duration-200">
              
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-base font-bold text-slate-900 dark:text-white truncate max-w-[180px]" title={election.title}>
                      {election.title}
                    </h3>
                    <span className={`px-2 py-0.5 text-[9px] uppercase tracking-wider font-bold rounded-md ${
                      displayStatus === 'Completed' ? 'bg-slate-100 text-slate-700 border border-slate-200' :
                      displayStatus === 'Draft' ? 'bg-orange-50 text-orange-700 border border-orange-200' : 
                      'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    }`}>
                      {displayStatus}
                    </span>
                  </div>
                  
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">
                    {new Date(election.startDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })} - {new Date(election.endDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                  </p>

                  <div className="mt-4">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1.5">Candidates ({election.candidates.length})</span>
                    <div className="flex flex-wrap gap-1.5 max-h-16 overflow-y-auto pr-1">
                      {election.candidates.map((candidate, idx) => {
                        const isWinner = displayStatus === 'Completed' && hasVotes && !isTie && candidate.name === topCandidate.name;
                        return (
                          <span 
                            key={idx} 
                            className={`text-[10px] px-2 py-0.5 rounded-md flex items-center gap-1 border ${
                              isWinner 
                                ? 'bg-amber-50 border-amber-200 text-amber-700 font-bold dark:bg-amber-950/30 dark:border-amber-900/40 dark:text-amber-400' 
                                : 'bg-slate-50 border-slate-100 text-slate-600 dark:bg-slate-700/50 dark:border-slate-700 dark:text-slate-300'
                            }`}
                          >
                            {isWinner && <FaCrown className="text-[9px] text-amber-600" />}
                            {candidate.name}
                          </span>
                        );
                      })}
                    </div>
                  </div>

                  {displayStatus === 'Completed' && hasVotes && (
                    <div className="mt-3 bg-amber-50/50 dark:bg-amber-950/10 border border-amber-100/50 dark:border-amber-900/30 rounded-lg p-2 flex items-center justify-between text-[11px] text-amber-800 dark:text-amber-400">
                      <span className="font-semibold flex items-center gap-1">
                        <FaTrophy className="text-amber-600 text-[10px]" />
                        {isTie ? "Result: Tie Draw" : `Winner: ${topCandidate.name}`}
                      </span>
                      <span className="font-bold text-[9px] bg-amber-100/60 dark:bg-amber-900/40 px-1.5 py-0.5 rounded border border-amber-200/20">
                        {topCandidate.voteCount} votes
                      </span>
                    </div>
                  )}
                </div>

                <div className="mt-6 pt-3 border-t border-slate-100 dark:border-slate-700 flex justify-between items-center text-xs">
                  <div className="text-slate-500 dark:text-slate-400">
                    <span className="font-bold text-slate-900 dark:text-white">{election.totalVotes}</span> votes cast
                  </div>
                  <div className="flex gap-1.5">
                    <button onClick={() => setAnalyticsElection(election)} className="text-primary hover:text-primary-dark font-medium transition-colors text-[10px] flex items-center bg-blue-50 px-2 py-1 rounded" title="View Results Analytics">
                      <FaChartPie className="mr-1" /> Analytics
                    </button>
                    <button onClick={() => handleOpenEdit(election)} className="text-amber-600 hover:text-amber-700 font-medium transition-colors text-[10px] flex items-center bg-amber-50 px-2 py-1 rounded" title="Edit Dates/Title">
                      Edit
                    </button>
                    <button onClick={() => handleDelete(election.id)} className="text-red-500 hover:text-red-700 font-medium transition-colors text-[10px] flex items-center bg-red-50 px-2 py-1 rounded" title="Delete Election">
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  const renderVoters = () => (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center bg-slate-50/50 dark:bg-slate-800/50">
        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">Registered Voters</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">Manage all registered students and voters of the platform.</p>
        </div>
        <button
          onClick={() => setShowAddVoterModal(true)}
          className="inline-flex items-center px-3 py-1.5 border border-transparent rounded-lg shadow-sm text-xs font-medium text-white bg-secondary hover:bg-indigo-700 transition-colors"
        >
          <FaPlus className="mr-1" /> Add New Voter
        </button>
      </div>

      {votersLoading ? (
        <div className="p-10 text-center text-slate-500">Loading voters...</div>
      ) : voters.length === 0 ? (
        <div className="p-10 text-center text-slate-500">
          <FaUsers className="mx-auto text-4xl mb-3 text-slate-300" />
          <p className="font-medium">No voters registered yet.</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-700">
            <thead className="bg-slate-50 dark:bg-slate-800">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Voter Info</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Email Address</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Registered On</th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-slate-800 divide-y divide-slate-200 dark:divide-slate-700">
              {voters.map((v) => (
                <tr key={v._id || v.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-sm">
                        {v.name.charAt(0).toUpperCase()}
                      </div>
                      <span className="font-semibold text-slate-900 dark:text-white text-sm">{v.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600 dark:text-slate-300">
                    {v.email}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 dark:text-slate-400">
                    {v.createdAt ? new Date(v.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) : 'N/A'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button
                      onClick={() => handleDeleteVoter(v._id || v.id)}
                      className="text-red-500 hover:text-red-700 bg-red-50 dark:bg-red-900/20 px-3 py-1 rounded transition-colors text-xs font-medium"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );

  const renderSettings = () => (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-6">
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
          <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">Admin Profile Details</h3>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center font-bold text-2xl border-4 border-slate-100 shadow-sm">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div>
              <h4 className="text-lg font-bold text-slate-900 dark:text-white">{user?.name}</h4>
              <p className="text-sm text-slate-500 dark:text-slate-400">{user?.email}</p>
              <span className="mt-1.5 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-indigo-50 border border-indigo-200 text-indigo-700 uppercase tracking-wide">
                Role: {user?.role}
              </span>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
          <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">Change Password</h3>
          <form onSubmit={handlePasswordUpdate} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Current Password</label>
              <input
                type="password"
                required
                value={passwordForm.currentPassword}
                onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
                className="w-full border border-slate-300 dark:border-slate-600 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-primary focus:border-primary dark:bg-slate-700 dark:text-white transition"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">New Password</label>
                <input
                  type="password"
                  required
                  value={passwordForm.newPassword}
                  onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                  className="w-full border border-slate-300 dark:border-slate-600 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-primary focus:border-primary dark:bg-slate-700 dark:text-white transition"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Confirm New Password</label>
                <input
                  type="password"
                  required
                  value={passwordForm.confirmPassword}
                  onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                  className="w-full border border-slate-300 dark:border-slate-600 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-primary focus:border-primary dark:bg-slate-700 dark:text-white transition"
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={passwordLoading}
              className="px-4 py-2 text-sm font-medium text-white bg-primary hover:bg-primary-light rounded-lg transition disabled:bg-slate-300 disabled:cursor-not-allowed shadow-sm"
            >
              {passwordLoading ? "Updating..." : "Update Password"}
            </button>
          </form>
        </div>
      </div>

      <div className="space-y-6">
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
          <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">System Information</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-500 dark:text-slate-400">Database Status</span>
              <span className="px-2 py-0.5 rounded text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">Connected</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-500 dark:text-slate-400">API Gateway</span>
              <code className="text-xs">{import.meta.env.VITE_API_URL || "http://localhost:5000/api"}</code>
            </div>
            <div className="flex justify-between items-center text-sm border-t border-slate-100 dark:border-slate-700 pt-3">
              <span className="text-slate-500 dark:text-slate-400">Total Elections</span>
              <span className="font-semibold text-slate-900 dark:text-white">{elections.length}</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-500 dark:text-slate-400">Registered Voters</span>
              <span className="font-semibold text-slate-900 dark:text-white">{voters.length}</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-500 dark:text-slate-400">Active Sessions</span>
              <span className="font-semibold text-slate-900 dark:text-white">1 (You)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Admin Dashboard</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Welcome back, {user?.name}. Here's what's happening today.</p>
        </div>
        <div className="mt-4 md:mt-0">
          <button 
            onClick={() => setShowModal(true)}
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary-light transition-colors"
          >
            <FaPlus className="-ml-1 mr-2 h-4 w-4" /> Create New Election
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-slate-200 dark:border-slate-700 mb-6">
        <nav className="-mb-px flex space-x-6">
          {['overview', 'elections', 'voters', 'settings'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`${
                activeTab === tab
                  ? 'border-primary text-primary dark:text-primary-light'
                  : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
              } whitespace-nowrap py-3 px-1 border-b-2 font-medium text-sm capitalize transition-colors`}
            >
              {tab}
            </button>
          ))}
        </nav>
      </div>

      {activeTab === 'overview' && renderOverview()}
      {activeTab === 'elections' && renderElections()}
      {activeTab === 'voters' && renderVoters()}
      {activeTab === 'settings' && renderSettings()}

      {/* Create Election Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-2xl rounded-xl shadow-2xl">
            <div className="border-b px-6 py-5 flex justify-between items-center">
              <h2 className="text-xl font-bold text-slate-900">Create Election</h2>
              <button onClick={() => setShowModal(false)}>
                <FaTimes className="text-xl text-slate-500 hover:text-slate-700 transition" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Election Title</label>
                <input
                  type="text"
                  name="title"
                  placeholder="e.g., Presidential Election 2026"
                  value={formData.title}
                  onChange={handleChange}
                  required
                  className="w-full border border-slate-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-primary focus:border-primary transition"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Start Date</label>
                  <input
                    type="date"
                    name="startDate"
                    value={formData.startDate}
                    onChange={handleChange}
                    required
                    className="w-full border border-slate-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-primary focus:border-primary transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">End Date</label>
                  <input
                    type="date"
                    name="endDate"
                    value={formData.endDate}
                    onChange={handleChange}
                    required
                    className="w-full border border-slate-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-primary focus:border-primary transition"
                  />
                </div>
              </div>

              {/* Candidates */}
              <div>
                <div className="flex justify-between mb-2">
                  <label className="block text-sm font-medium text-slate-700">Candidates</label>
                  <button
                    type="button"
                    onClick={addCandidateField}
                    className="text-primary hover:text-primary-light font-medium text-sm transition"
                  >
                    + Add Candidate
                  </button>
                </div>

                <div className="space-y-3">
                  {formData.candidates.map((candidate, index) => (
                    <div key={index} className="flex gap-3 items-center">
                      <input
                        type="text"
                        value={candidate.name}
                        onChange={(e) => handleCandidateChange(index, 'name', e.target.value)}
                        placeholder={`Candidate ${index + 1} Name`}
                        required
                        className="flex-1 border border-slate-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary focus:border-primary transition"
                      />
                      <div className="flex-1 flex items-center gap-2">
                        <label className="text-xs font-medium text-slate-500 whitespace-nowrap bg-slate-50 px-3 py-2 rounded border border-slate-200 cursor-pointer hover:bg-slate-100 transition">
                          {candidate.imageFile ? "Image Selected" : "Upload Image"}
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleImageChange(index, e)}
                            className="hidden"
                          />
                        </label>
                        <span className="text-xs text-slate-400 truncate max-w-[100px]">
                          {candidate.imageFile ? candidate.imageFile.name : "No file"}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeCandidate(index)}
                        className="bg-red-50 text-red-500 hover:bg-red-100 hover:text-red-600 px-4 py-2 rounded-lg transition flex items-center justify-center"
                      >
                        <FaTimes />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-5 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-sm font-medium text-white bg-primary rounded-lg hover:bg-primary-light transition shadow-sm"
                >
                  Create Election
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {/* Analytics Modal */}
      {analyticsElection && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl max-w-2xl w-full p-6 relative">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                Analytics: {analyticsElection.title}
              </h2>
              <button 
                onClick={() => setAnalyticsElection(null)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
              >
                <FaTimes className="text-xl" />
              </button>
            </div>

            <div className="h-80 w-full flex items-center justify-center">
              {analyticsElection.totalVotes > 0 ? (
                <div className="w-full h-full max-w-sm">
                  <Pie 
                    data={{
                      labels: analyticsElection.candidates.map(c => c.name),
                      datasets: [
                        {
                          data: analyticsElection.candidates.map(c => c.voteCount || 0),
                          backgroundColor: ['#3B82F6', '#818CF8', '#34D399', '#FBBF24', '#F87171'],
                          borderWidth: 1,
                        },
                      ],
                    }}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                      plugins: {
                        legend: { position: 'bottom' }
                      }
                    }}
                  />
                </div>
              ) : (
                <div className="text-slate-500 flex flex-col items-center">
                  <FaChartPie className="text-5xl mb-3 text-slate-300" />
                  <p>No votes have been cast yet.</p>
                </div>
              )}
            </div>
            
            <div className="mt-4 flex justify-between bg-slate-50 dark:bg-slate-700 p-4 rounded-xl">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider font-bold">Total Votes</p>
                <p className="text-xl font-black text-slate-900 dark:text-white">{analyticsElection.totalVotes}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider font-bold">Status</p>
                <p className="text-xl font-black text-primary">{analyticsElection.status}</p>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Add Voter Modal */}
      {showAddVoterModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-800 w-full max-w-md rounded-xl shadow-2xl overflow-hidden">
            <div className="border-b dark:border-slate-700 px-6 py-4 flex justify-between items-center bg-slate-50/50 dark:bg-slate-800/50">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">Add New Voter</h2>
              <button onClick={() => setShowAddVoterModal(false)}>
                <FaTimes className="text-slate-500 hover:text-slate-700 dark:hover:text-slate-200 transition" />
              </button>
            </div>

            <form onSubmit={handleAddVoter} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Akshara Sharma"
                  value={newVoterData.name}
                  onChange={(e) => setNewVoterData({ ...newVoterData, name: e.target.value })}
                  className="w-full border border-slate-300 dark:border-slate-600 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary focus:border-primary dark:bg-slate-700 dark:text-white transition"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="e.g. akshara@gmail.com"
                  value={newVoterData.email}
                  onChange={(e) => setNewVoterData({ ...newVoterData, email: e.target.value })}
                  className="w-full border border-slate-300 dark:border-slate-600 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary focus:border-primary dark:bg-slate-700 dark:text-white transition"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Default Password</label>
                <input
                  type="password"
                  required
                  placeholder="e.g. 123456"
                  value={newVoterData.password}
                  onChange={(e) => setNewVoterData({ ...newVoterData, password: e.target.value })}
                  className="w-full border border-slate-300 dark:border-slate-600 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary focus:border-primary dark:bg-slate-700 dark:text-white transition"
                />
              </div>

              <div className="pt-4 border-t dark:border-slate-700 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowAddVoterModal(false)}
                  className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-600 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-sm font-medium text-white bg-primary rounded-lg hover:bg-primary-light transition shadow-sm"
                >
                  Register Voter
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Election Modal */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-800 w-full max-w-lg rounded-xl shadow-2xl overflow-hidden">
            <div className="border-b dark:border-slate-700 px-6 py-4 flex justify-between items-center bg-slate-50/50 dark:bg-slate-800/50">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">Edit Election Details</h2>
              <button onClick={() => setShowEditModal(false)}>
                <FaTimes className="text-slate-500 hover:text-slate-700 dark:hover:text-slate-200 transition" />
              </button>
            </div>

            <form onSubmit={handleEditSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Election Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Student Council Election"
                  value={editFormData.title}
                  onChange={(e) => setEditFormData({ ...editFormData, title: e.target.value })}
                  className="w-full border border-slate-300 dark:border-slate-600 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary focus:border-primary dark:bg-slate-700 dark:text-white transition"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Start Date</label>
                  <input
                    type="date"
                    required
                    value={editFormData.startDate}
                    onChange={(e) => setEditFormData({ ...editFormData, startDate: e.target.value })}
                    className="w-full border border-slate-300 dark:border-slate-600 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary focus:border-primary dark:bg-slate-700 dark:text-white transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">End Date</label>
                  <input
                    type="date"
                    required
                    value={editFormData.endDate}
                    onChange={(e) => setEditFormData({ ...editFormData, endDate: e.target.value })}
                    className="w-full border border-slate-300 dark:border-slate-600 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary focus:border-primary dark:bg-slate-700 dark:text-white transition"
                  />
                </div>
              </div>

              <div className="pt-4 border-t dark:border-slate-700 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowEditModal(false)}
                  className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-600 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-sm font-medium text-white bg-primary rounded-lg hover:bg-primary-light transition shadow-sm"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default AdminPanel;
