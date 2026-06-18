import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useElection } from '../context/ElectionContext';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement } from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';
import { FaArrowLeft, FaShareAlt, FaDownload, FaCircle, FaTrophy, FaCrown } from 'react-icons/fa';
import confetti from 'canvas-confetti';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement);

const ResultsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getElectionById } = useElection();
  const [election, setElection] = useState(null);
  const [celebrationParticles, setCelebrationParticles] = useState([]);

  // Load election and trigger celebrations
  useEffect(() => {
    const data = getElectionById(id);
    if (data) {
      setElection(data);
      const ended = data.status === 'Completed' || new Date(data.endDate) < new Date();
      const hasVotes = data.candidates && data.candidates.some(c => c.voteCount > 0);
      
      if (ended && hasVotes) {
        // 1. Fire continuous 5-second fireworks show!
        const duration = 5 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 25, spread: 360, ticks: 50, zIndex: 50 };

        const randomInRange = (min, max) => Math.random() * (max - min) + min;

        // Initial big blast
        confetti({
          particleCount: 140,
          spread: 80,
          origin: { y: 0.6 }
        });

        const interval = setInterval(() => {
          const timeLeft = animationEnd - Date.now();

          if (timeLeft <= 0) {
            return clearInterval(interval);
          }

          const particleCount = 45 * (timeLeft / duration);
          confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
          confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
        }, 300);

        // 2. Generate floating celebratory emojis
        const emojis = ['🎉', '✨', '🏆', '👑', '🎈', '⭐️', '🎊'];
        const particles = Array.from({ length: 18 }).map((_, i) => ({
          id: i,
          emoji: emojis[Math.floor(Math.random() * emojis.length)],
          left: `${Math.random() * 100}%`,
          delay: `${Math.random() * 4}s`,
          duration: `${4 + Math.random() * 4}s`,
          scale: 0.6 + Math.random() * 0.8
        }));
        setCelebrationParticles(particles);

        return () => clearInterval(interval);
      }
    } else {
      navigate('/dashboard');
    }
  }, [id, getElectionById, navigate]);

  if (!election) return (
    <div className="flex justify-center items-center h-screen dark:bg-gray-900">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
    </div>
  );

  const colors = [
    'rgba(99, 102, 241, 0.85)',   // Indigo
    'rgba(6, 182, 212, 0.85)',    // Cyan
    'rgba(236, 72, 153, 0.85)',   // Rose
    'rgba(16, 185, 129, 0.85)',   // Emerald
    'rgba(245, 158, 11, 0.85)',   // Amber
  ];

  const borderColors = [
    'rgb(99, 102, 241)',
    'rgb(6, 182, 212)',
    'rgb(236, 72, 153)',
    'rgb(16, 185, 129)',
    'rgb(245, 158, 11)',
  ];

  const barChartData = {
    labels: election.candidates.map(o => o.name),
    datasets: [
      {
        label: 'Votes Cast',
        data: election.candidates.map(o => o.voteCount),
        backgroundColor: colors,
        borderColor: borderColors,
        borderWidth: 1.5,
        borderRadius: 6,
      },
    ],
  };

  const doughnutChartData = {
    labels: election.candidates.map(o => o.name),
    datasets: [
      {
        data: election.candidates.map(o => o.voteCount),
        backgroundColor: colors,
        borderColor: borderColors,
        borderWidth: 1.5,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'rgba(15, 23, 42, 0.9)',
        titleFont: { size: 11, weight: 'bold', family: 'Inter, sans-serif' },
        bodyFont: { size: 11, family: 'Inter, sans-serif' },
        padding: 8,
        cornerRadius: 6,
      }
    },
    scales: {
      x: {
        grid: {
          display: false
        },
        ticks: {
          font: { size: 10, family: 'Inter, sans-serif', weight: '500' },
          color: '#64748b'
        }
      },
      y: {
        beginAtZero: true,
        grid: {
          color: '#f1f5f9'
        },
        ticks: {
          precision: 0,
          font: { size: 10, family: 'Inter, sans-serif' },
          color: '#64748b'
        }
      }
    }
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: '#64748b',
          usePointStyle: true,
          pointStyle: 'circle',
          padding: 12,
          font: { size: 10, family: 'Inter, sans-serif', weight: '500' }
        }
      },
      tooltip: {
        backgroundColor: 'rgba(15, 23, 42, 0.9)',
        padding: 8,
        cornerRadius: 6,
      }
    },
    cutout: '70%'
  };

  // Sort options by vote count for the leaderboard
  const sortedOptions = [...election.candidates].sort((a, b) => b.voteCount - a.voteCount);
  const isCompleted = election.status === 'Completed' || new Date(election.endDate) < new Date();
  const topCandidate = sortedOptions[0];
  const isTie = sortedOptions.length > 1 && topCandidate.voteCount === sortedOptions[1].voteCount && topCandidate.voteCount > 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <style>{`
        @keyframes floatUp {
          0% {
            transform: translateY(20px) scale(0.3);
            opacity: 0;
          }
          15% {
            opacity: 0.8;
          }
          85% {
            opacity: 0.8;
          }
          100% {
            transform: translateY(-220px) scale(1.1);
            opacity: 0;
          }
        }
        @keyframes sway {
          0%, 100% {
            transform: translateX(0px);
          }
          50% {
            transform: translateX(12px);
          }
        }
        .celebrate-particle {
          position: absolute;
          bottom: 10px;
          font-size: 16px;
          pointer-events: none;
          opacity: 0;
          animation-name: floatUp, sway;
          animation-timing-function: ease-out, ease-in-out;
          animation-iteration-count: infinite, infinite;
          z-index: 1;
        }
      `}</style>
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4 border-b border-slate-100 dark:border-slate-800 pb-5">
        <div>
          <button 
            onClick={() => navigate(-1)}
            className="group flex items-center text-xs font-semibold text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-primary-light mb-2 transition"
          >
            <FaArrowLeft className="mr-1.5 group-hover:-translate-x-0.5 transition-transform" /> Back to Dashboard
          </button>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white leading-tight tracking-tight">{election.title} - Results</h1>
          <div className="flex items-center space-x-2.5 mt-1">
            <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] uppercase tracking-wider font-semibold ${election.status === 'Active' ? 'bg-blue-50 text-blue-700 border border-blue-200 dark:bg-blue-950/20 dark:text-blue-400' : 'bg-slate-50 text-slate-700 border border-slate-200 dark:bg-slate-950/20 dark:text-slate-400'}`}>
              {election.status === 'Active' ? <><FaCircle className="mr-1 text-[5px] animate-pulse" /> Live Update</> : 'Completed'}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Total Ballots Cast: <strong className="text-slate-800 dark:text-white font-bold">{election.totalVotes}</strong></span>
          </div>
        </div>
        <div className="flex space-x-2.5">
          <button className="flex items-center px-3.5 py-2 border border-slate-200 dark:border-slate-700 rounded-xl shadow-sm text-xs font-bold text-slate-600 dark:text-slate-200 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 transition">
            <FaShareAlt className="mr-1.5 text-slate-400" /> Share
          </button>
          <button className="flex items-center px-3.5 py-2 border border-transparent rounded-xl shadow-sm text-xs font-bold text-white bg-primary hover:bg-primary-light transition">
            <FaDownload className="mr-1.5" /> Export PDF
          </button>
        </div>
      </div>

      {/* Winner Showcase Banner */}
      {isCompleted && topCandidate && topCandidate.voteCount > 0 && (
        <div className="mb-6 relative overflow-hidden bg-gradient-to-r from-amber-500 via-amber-600 to-yellow-500 rounded-2xl p-6 text-white shadow-lg shadow-amber-500/20 border border-amber-400">
          {/* Animated light rays / circles */}
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-2xl pointer-events-none animate-pulse"></div>
          <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-2xl pointer-events-none animate-pulse"></div>
          
          {/* Floating Emoji Particles */}
          {celebrationParticles.map(p => (
            <span 
              key={p.id}
              className="celebrate-particle select-none"
              style={{
                left: p.left,
                animationDelay: p.delay,
                animationDuration: `${p.duration}, 2.5s`,
                fontSize: `${14 * p.scale}px`
              }}
            >
              {p.emoji}
            </span>
          ))}
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
            <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
              
              {/* Winner Avatar with bouncing crown */}
              <div className="relative flex-shrink-0">
                <div className="absolute inset-0 rounded-full bg-white/20 animate-ping pointer-events-none"></div>
                <div className="w-16 h-16 rounded-full bg-white text-amber-600 border-4 border-amber-300 shadow-md flex items-center justify-center font-extrabold text-2xl overflow-hidden">
                  {topCandidate.imageUrl ? (
                    <img 
                      src={topCandidate.imageUrl} 
                      alt={topCandidate.name} 
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    topCandidate.name.charAt(0).toUpperCase()
                  )}
                </div>
                <div className="absolute -top-2 -right-2 bg-yellow-400 text-white w-6 h-6 rounded-full flex items-center justify-center border-2 border-white shadow animate-bounce">
                  <FaCrown className="text-xs" />
                </div>
              </div>

              <div>
                <span className="bg-white/20 text-white text-[9px] font-extrabold uppercase tracking-widest px-2.5 py-0.5 rounded-full border border-white/30 select-none inline-block mb-1.5">
                  Election Champion 🏆
                </span>
                <h2 className="text-xl font-black tracking-tight leading-none text-white">
                  {isTie ? "It's a Tie Draw!" : `${topCandidate.name} Wins!`}
                </h2>
                <p className="text-xs text-amber-50/90 mt-1.5 leading-relaxed max-w-lg">
                  {isTie ? (
                    <span>
                      The voting period has closed in a tie between the top candidates with <strong className="text-white font-bold">{topCandidate.voteCount}</strong> votes each.
                    </span>
                  ) : (
                    <span>
                      Congratulations to <strong className="text-white font-extrabold underline decoration-wavy decoration-yellow-300">{topCandidate.name}</strong> on winning the election with <strong className="text-white font-extrabold">{topCandidate.voteCount}</strong> votes ({Math.round((topCandidate.voteCount / election.totalVotes) * 100) || 0}% share of total ballots)!
                    </span>
                  )}
                </p>
              </div>
            </div>
            
            <div className="flex flex-col items-center gap-1.5 bg-white/15 backdrop-blur-sm px-5 py-3 rounded-2xl border border-white/20 shadow-inner flex-shrink-0">
              <span className="text-[10px] text-amber-100 uppercase font-black tracking-wider leading-none">Winner Score</span>
              <span className="text-3xl font-black leading-none">{topCandidate.voteCount}</span>
              <span className="text-[9px] text-amber-50 font-bold opacity-80 leading-none">Votes Received</span>
            </div>
          </div>
        </div>
      )}

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Main Charts Area */}
        <div className="lg:col-span-2 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.02)] border border-slate-100 dark:border-slate-700/60 p-5">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Vote Distribution</h3>
              <div className="h-56 w-full">
                <Bar data={barChartData} options={chartOptions} />
              </div>
            </div>
            
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.02)] border border-slate-100 dark:border-slate-700/60 p-5">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Percentage Breakdown</h3>
              <div className="h-56 w-full">
                <Doughnut data={doughnutChartData} options={doughnutOptions} />
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar / Leaderboard */}
        <div className="space-y-5">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.02)] border border-slate-100 dark:border-slate-700/60 p-5">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Leaderboard</h3>
            <div className="space-y-3">
              {sortedOptions.map((option, index) => {
                const percentage = election.totalVotes > 0 
                  ? Math.round((option.voteCount / election.totalVotes) * 100) 
                  : 0;
                const candidateColor = borderColors[election.candidates.findIndex(o => o.name === option.name) % borderColors.length];
                
                return (
                  <div key={option.name} className="flex flex-col p-3 rounded-xl border border-slate-50 dark:border-slate-800 hover:border-slate-100 dark:hover:border-slate-700 bg-slate-50/20 dark:bg-slate-900/10 transition">
                    <div className="flex justify-between items-center mb-2">
                      <div className="flex items-center">
                        <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold mr-2.5 flex-shrink-0 ${
                          index === 0 ? 'bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400' :
                          index === 1 ? 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400' :
                          index === 2 ? 'bg-orange-50 text-orange-700 dark:bg-orange-950/30 dark:text-orange-400' :
                          'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-500'
                        }`}>
                          {isCompleted && index === 0 && !isTie && topCandidate.voteCount > 0 ? (
                            <FaCrown className="text-amber-600 text-xs animate-bounce" />
                          ) : (
                            index + 1
                          )}
                        </span>
                        <div>
                          <p className="text-xs font-bold text-slate-800 dark:text-white leading-tight">{option.name}</p>
                          <p className="text-[10px] text-slate-400 mt-0.5 font-medium">{option.voteCount} votes</p>
                        </div>
                      </div>
                      <span className="text-xs font-extrabold text-slate-800 dark:text-white">{percentage}%</span>
                    </div>
                    <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-1.5 overflow-hidden">
                      <div 
                        className="h-1.5 rounded-full transition-all duration-1000" 
                        style={{ 
                          width: `${percentage}%`,
                          backgroundColor: candidateColor
                        }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Turnout widget */}
          <div className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-2xl shadow-lg shadow-indigo-600/10 p-5 text-white relative overflow-hidden">
            <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-white/10 rounded-full blur-xl pointer-events-none"></div>
            
            <h3 className="text-xs font-bold uppercase tracking-wider mb-2 text-indigo-100/90">Participation Rate</h3>
            <div className="flex items-baseline space-x-1.5 mb-3">
              <span className="text-3xl font-extrabold tracking-tight">{Math.round((election.totalVotes / election.voterCount) * 100) || 0}%</span>
              <span className="text-[10px] text-indigo-100 font-medium">turnout</span>
            </div>
            <div className="w-full bg-white/20 rounded-full h-1.5 mb-3 overflow-hidden">
              <div 
                className="bg-white h-1.5 rounded-full transition-all duration-500" 
                style={{ width: `${(election.totalVotes / election.voterCount) * 100 || 0}%` }}
              ></div>
            </div>
            <p className="text-[11px] text-indigo-100/80 leading-relaxed font-medium">
              {election.totalVotes} of {election.voterCount} registered voters successfully cast their ballots.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultsPage;
