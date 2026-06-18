import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import {
  FaCheckCircle,
  FaExclamationTriangle,
  FaArrowLeft,
  FaArrowRight,
} from "react-icons/fa";
import confetti from "canvas-confetti";
import { useElection } from "../context/ElectionContext";
import { useAuth } from "../context/AuthContext";

const VotingPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { elections, castVote } = useElection();
  const { user } = useAuth();

  const [election, setElection] =
    useState(null);

  const [
    selectedCandidate,
    setSelectedCandidate,
  ] = useState("");

  const [
    showConfirm,
    setShowConfirm,
  ] = useState(false);

  const [voted, setVoted] =
    useState(false);

  const [receipt, setReceipt] =
    useState("");

  // Load election from context and perform redirect checks
  useEffect(() => {
    const foundElection = elections.find(
      (e) => e.id === id || e._id === id
    );

    if (foundElection) {
      setElection(foundElection);
      
      const ended = foundElection.status === 'Completed' || new Date(foundElection.endDate) < new Date();
      const alreadyVoted = foundElection.voters && (foundElection.voters.includes(user?._id) || foundElection.voters.includes(user?.id));
      
      if (ended) {
        toast.info("This election has ended. Redirecting to results...");
        navigate(`/dashboard/results/${foundElection.id}`, { replace: true });
      } else if (alreadyVoted) {
        toast.info("You have already voted in this election. Redirecting to results...");
        navigate(`/dashboard/results/${foundElection.id}`, { replace: true });
      }
    } else {
      toast.error("Election not found");
      navigate("/dashboard");
    }
  }, [id, elections, navigate, user]);

  // Submit vote
  const handleVoteSubmit =
    async () => {
      if (
        !selectedCandidate
      )
        return;

      const result = await castVote(id, selectedCandidate);

      if (!result.success) {
        toast.error(result.message);
        setShowConfirm(false);
        return;
      }

      setTimeout(() => {
        setVoted(true);

        setReceipt(
          `VS-${Math.random()
            .toString(36)
            .substring(2, 10)
            .toUpperCase()}`
        );

        setShowConfirm(
          false
        );

        confetti({
          particleCount: 150,
          spread: 70,
          origin: {
            y: 0.6,
          },
        });

        toast.success(
          "Vote submitted successfully!"
        );
      }, 800);
    };

  // Loading state
  if (!election) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-100">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  // Success Page
  if (voted) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12">
        <div className="bg-white rounded-3xl shadow-xl p-8 text-center">

          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <FaCheckCircle className="text-5xl text-green-500" />
          </div>

          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Vote Submitted!
          </h2>

          <p className="text-gray-600 mb-8">
            Your vote for{" "}
            <span className="font-semibold">
              {
                election.title
              }
            </span>{" "}
            has been recorded.
          </p>

          <div className="bg-gray-100 rounded-xl p-5 max-w-sm mx-auto mb-8">
            <p className="text-sm text-gray-500 mb-1">
              Confirmation
              Receipt
            </p>

            <p className="text-2xl font-mono font-bold tracking-wider text-blue-600">
              {receipt}
            </p>
          </div>

          <button
            onClick={() =>
              navigate(
                "/dashboard"
              )
            }
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold"
          >
            Return to
            Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6">

      {/* Back */}
      <button
        onClick={() =>
          navigate(-1)
        }
        className="flex items-center text-sm font-medium text-slate-500 hover:text-slate-900 mb-6 transition"
      >
        <FaArrowLeft className="mr-2" />
        Back to Dashboard
      </button>

      {/* Card */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">

        {/* Header */}
        <div className="bg-slate-900 p-6 text-white">

          <div className="flex justify-between items-start mb-3">

            <span className="bg-white/10 px-2 py-0.5 rounded text-[10px] uppercase tracking-wider font-semibold">
              Active
            </span>

            <span className="text-sm text-blue-100">
              Ends{" "}
              {new Date(
                election.endDate
              ).toLocaleDateString()}
            </span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight mb-1">
            {
              election.title
            }
          </h1>

          <p className="text-sm text-slate-300">
            Choose one
            candidate to cast
            your vote.
          </p>
        </div>

        {/* Candidates */}
        <div className="p-6">

          <h2 className="text-lg font-semibold text-slate-900 mb-4">
            Select Candidate
          </h2>

          <div className="space-y-4">
            {election.candidates.map(
              (
                candidate,
                index
              ) => {
                const isSelected =
                  selectedCandidate ===
                  candidate.name;


                return (
                  <div
                    key={index}
                    onClick={() => setSelectedCandidate(candidate.name)}
                    className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex items-center shadow-sm ${
                      isSelected
                        ? "border-primary bg-indigo-50/50"
                        : "border-slate-100 hover:border-primary/40 hover:bg-slate-50"
                    }`}
                  >
                    <div className="mr-4">
                      <div
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                          isSelected
                            ? "bg-primary border-primary"
                            : "border-slate-300 bg-white"
                        }`}
                      >
                        {isSelected && (
                          <div className="w-2 h-2 bg-white rounded-full" />
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-4 flex-1">
                      {candidate.imageUrl ? (
                        <img 
                          src={candidate.imageUrl} 
                          alt={candidate.name} 
                          className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm"
                        />
                      ) : (
                        <div className="w-12 h-12 rounded-full bg-slate-200 border-2 border-white shadow-sm flex items-center justify-center text-slate-500 font-bold text-lg">
                          {candidate.name.charAt(0).toUpperCase()}
                        </div>
                      )}
                      <h3
                        className={`text-lg font-bold ${
                          isSelected
                            ? "text-primary"
                            : "text-slate-800"
                        }`}
                      >
                        {candidate.name}
                      </h3>
                    </div>
                  </div>
                );
              }
            )}
          </div>

          {/* Submit */}
          <div className="mt-10 border-t pt-6 flex justify-between items-center">

            <div className="text-xs font-medium text-slate-500 uppercase tracking-wider">
              {selectedCandidate
                ? "1 candidate selected"
                : "No candidate selected"}
            </div>

            <button
              onClick={() =>
                setShowConfirm(
                  true
                )
              }
              disabled={
                !selectedCandidate
              }
              className={`px-5 py-2 rounded-lg text-sm font-medium flex items-center transition ${
                selectedCandidate
                  ? "bg-primary hover:bg-primary-light text-white"
                  : "bg-slate-100 text-slate-400 cursor-not-allowed"
              }`}
            >
              Review & Submit
              <FaArrowRight className="ml-2" />
            </button>
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      {showConfirm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">

          <div className="bg-white rounded-3xl shadow-xl max-w-lg w-full p-6">

            <div className="flex items-center mb-4">

              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mr-4">
                <FaExclamationTriangle className="text-orange-500" />
              </div>

              <h2 className="text-2xl font-bold">
                Confirm Vote
              </h2>
            </div>

            <p className="text-gray-600 mb-5">
              Once submitted,
              your vote cannot
              be changed.
            </p>

            <div className="bg-gray-100 rounded-xl p-4 mb-6">
              <h4 className="font-semibold mb-2">
                Selected
                Candidate
              </h4>

              <p className="font-bold text-blue-600">
                {
                  selectedCandidate
                }
              </p>
            </div>

            <div className="flex justify-end gap-3">

              <button
                onClick={() =>
                  setShowConfirm(
                    false
                  )
                }
                className="px-5 py-3 border rounded-xl"
              >
                Cancel
              </button>

              <button
                onClick={
                  handleVoteSubmit
                }
                className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-semibold"
              >
                Confirm Vote
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VotingPage;