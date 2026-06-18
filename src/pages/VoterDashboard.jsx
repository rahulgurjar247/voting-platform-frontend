import React, {
  useState,
  useEffect,
} from "react";
import {
  useNavigate,
} from "react-router-dom";
import {
  FaTimes,
  FaVoteYea,
  FaCalendarAlt,
  FaUsers,
  FaFire,
  FaCheckCircle,
} from "react-icons/fa";

import { useElection } from "../context/ElectionContext";
import { useAuth } from "../context/AuthContext";

const VoterDashboard = () => {
  const navigate = useNavigate();

  const { elections, loading } = useElection();
  const { user } = useAuth();

  // Remaining days
  const getRemainingDays = (endDate) => {
    const today = new Date();
    const end = new Date(endDate);
    const diff = end - today;
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24));

    if (days < 0) return "Election Ended";
    if (days === 0) return "Ending Today";
    return `${days} day${days > 1 ? "s" : ""} left`;
  };

  if (loading) {
    return <div className="min-h-screen bg-gray-100 flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6">

      {/* Header */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-10">

        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Election Dashboard
          </h1>

          <p className="text-sm text-slate-500 mt-1">
            View active elections and cast your vote securely.
          </p>
        </div>

      </div>

      {/* Stats */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">

        {/* Total */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200">
          <div className="flex items-center gap-3">

            <div className="w-10 h-10 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center">
              <FaVoteYea className="text-indigo-600 text-lg" />
            </div>

            <div>
              <p className="text-slate-500 text-xs font-medium uppercase tracking-wider">
                Total
                Elections
              </p>

              <h2 className="text-xl font-bold text-slate-900">
                {
                  elections.length
                }
              </h2>
            </div>
          </div>
        </div>

        {/* Running */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200">
          <div className="flex items-center gap-3">

            <div className="w-10 h-10 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center justify-center">
              <FaFire className="text-emerald-600 text-lg" />
            </div>

            <div>
              <p className="text-slate-500 text-xs font-medium uppercase tracking-wider">
                Running
                Elections
              </p>

              <h2 className="text-xl font-bold text-slate-900">
                {
                  elections.length
                }
              </h2>
            </div>
          </div>
        </div>

        {/* Candidates */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200">
          <div className="flex items-center gap-3">

            <div className="w-10 h-10 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center">
              <FaUsers className="text-blue-600 text-lg" />
            </div>

            <div>
              <p className="text-slate-500 text-xs font-medium uppercase tracking-wider">
                Total
                Candidates
              </p>

              <h2 className="text-xl font-bold text-slate-900">
                {elections.reduce(
                  (
                    acc,
                    election
                  ) =>
                    acc +
                    election
                      .candidates
                      .length,
                  0
                )}
              </h2>
            </div>
          </div>
        </div>
      </div>

      {/* Election cards */}
      {elections.length === 0 ? (
        <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-sm border border-slate-200 p-12 text-center mt-8">
          <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <FaVoteYea className="text-4xl text-slate-300" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">No Active Elections</h2>
          <p className="text-slate-500 mb-6 max-w-md mx-auto">
            There are currently no active elections available for you to vote on. Please check back later when an administrator creates a new election.
          </p>
        </div>
      ) : (
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {elections.map((election) => {
            const hasAlreadyVoted = election.voters && (election.voters.includes(user?._id) || election.voters.includes(user?.id));
            const hasEnded = election.status === 'Completed' || new Date(election.endDate) < new Date();
            
            return (
              <div
                key={
                  election.id
                }
                className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition overflow-hidden flex flex-col"
              >

                <div className="h-1 bg-gradient-to-r from-primary to-secondary"></div>

                <div className="p-5 flex-1 flex flex-col">

                  <div className="flex justify-between items-center mb-3">
                    {hasAlreadyVoted ? (
                      <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-md flex items-center gap-1 select-none">
                        <FaCheckCircle className="text-[9px]" /> Voted
                      </span>
                    ) : hasEnded ? (
                      <span className="bg-slate-100 text-slate-700 border border-slate-200 text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-md select-none">
                        Ended
                      </span>
                    ) : (
                      <span className="bg-blue-50 text-blue-700 border border-blue-200 text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-md select-none">
                        Active
                      </span>
                    )}

                    <div className="flex items-center text-sm text-gray-500">
                      <FaCalendarAlt className="mr-1" />
                      {getRemainingDays(
                        election.endDate
                      )}
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold mb-3 text-slate-900">
                    {election.title}
                  </h3>

                  <div className="bg-slate-50/50 border border-slate-100 rounded-xl p-4 mb-5 text-sm flex flex-col gap-2">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-500 font-medium text-xs uppercase tracking-wider">Start Date</span>
                      <span className="font-semibold text-slate-800">{new Date(election.startDate).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-500 font-medium text-xs uppercase tracking-wider">End Date</span>
                      <span className="font-semibold text-slate-800">{new Date(election.endDate).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                    </div>
                  </div>

                  <div className="mb-6 flex-1">
                    <h4 className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-3">
                      Candidates
                    </h4>

                    <div className="flex flex-wrap gap-2">
                      {election.candidates.map((candidate, index) => (
                        <div key={index} className="flex items-center gap-2 bg-white border border-slate-200 shadow-sm px-3 py-1.5 rounded-full text-xs font-medium text-slate-700 hover:border-primary/30 transition-colors">
                          {candidate.imageUrl && (
                            <img src={candidate.imageUrl} alt={candidate.name} className="w-5 h-5 rounded-full object-cover" />
                          )}
                          <span>{candidate.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {hasAlreadyVoted || hasEnded ? (
                    <button
                      onClick={() =>
                        navigate(
                          `/dashboard/results/${election.id}`
                        )
                      }
                      className={`w-full py-2 text-sm rounded-lg font-medium transition flex items-center justify-center gap-1.5 ${
                        hasAlreadyVoted 
                          ? "bg-emerald-600 hover:bg-emerald-700 text-white" 
                          : "bg-slate-900 hover:bg-slate-800 text-white"
                      }`}
                    >
                      {hasAlreadyVoted && <FaCheckCircle />} View Results
                    </button>
                  ) : (
                    <button
                      onClick={() =>
                        navigate(
                          `/dashboard/vote/${election.id}`
                        )
                      }
                      className="w-full bg-slate-900 hover:bg-slate-800 text-white py-2 text-sm rounded-lg font-medium transition"
                    >
                      Cast Vote
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};

export default VoterDashboard;