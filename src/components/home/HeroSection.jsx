import React from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaShieldAlt, FaVoteYea } from 'react-icons/fa';

const HeroSection = () => {
  return (
    <div className="relative bg-gradient-to-br from-primary-dark via-primary to-secondary overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20 pointer-events-none">
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-white blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-full h-1/2 bg-gradient-to-t from-primary-dark to-transparent"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 relative z-10">
        <div className="text-center md:text-left md:flex md:items-center md:justify-between">
          <div className="md:w-1/2 mb-12 md:mb-0">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6">
              <FaShieldAlt className="text-success mr-2" />
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
              Secure Voting for <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-yellow-400">Digital Future</span>
            </h1>
            <p className="text-lg md:text-xl text-blue-100 mb-8 max-w-2xl mx-auto md:mx-0">
              The most reliable, transparent, and user-friendly platform for online elections. Empowering organizations to run secure voting processes with confidence.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center md:justify-start">
              <Link
                to="/register"
                className="px-8 py-4 bg-white text-primary font-bold rounded-lg shadow-lg hover:shadow-xl hover:bg-gray-50 transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center"
              >
                Start Voting
              </Link>
              <Link
                to="/login"
                className="px-8 py-4 bg-transparent border-2 border-white/30 text-white font-bold rounded-lg hover:bg-white/10 transition-all duration-300 flex items-center justify-center group"
              >
                Create Election
                <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
          
          <div className="md:w-5/12 relative">
            {/* Abstract Graphic */}
            <div className="relative w-full max-w-md mx-auto aspect-square">
              {/* <div className="absolute inset-0 bg-gradient-to-tr from-accent to-yellow-400 rounded-full blur-2xl opacity-30 animate-pulse"></div> */}
              <div className="absolute inset-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 shadow-2xl flex flex-col justify-between p-6 ">
                <div className="flex justify-between items-center mb-4">
                  <div className="w-12 h-12 bg-primary/30 rounded-full flex items-center justify-center">
                    <FaVoteYea className="text-white text-xl" />
                  </div>
                  <span className="bg-success/20 text-success text-xs px-3 py-1 rounded-full font-semibold border border-success/30">Live</span>
                </div>
                <div className="space-y-4">
                  <div className="h-4 bg-white/20 rounded w-3/4"></div>
                  <div className="h-4 bg-white/20 rounded w-1/2"></div>
                </div>
                <div className="mt-8 space-y-3">
                  <div className="flex items-center space-x-3 p-3 bg-white/5 rounded-lg border border-white/10 hover:bg-white/10 transition-colors cursor-pointer">
                    <div className="w-4 h-4 rounded-full border-2 border-white"></div>
                    <span className="text-white font-medium">Candidate A</span>
                    <div className="flex-grow"></div>
                    <span className="text-blue-200 text-sm">45%</span>
                  </div>
                  <div className="flex items-center space-x-3 p-3 bg-primary/40 rounded-lg border border-primary-light/50 transition-colors cursor-pointer relative overflow-hidden">
                    <div className="absolute left-0 top-0 bottom-0 w-1/2 bg-primary-light/20 z-0"></div>
                    <div className="w-4 h-4 rounded-full bg-white flex items-center justify-center z-10">
                      <div className="w-2 h-2 rounded-full bg-primary"></div>
                    </div>
                    <span className="text-white font-medium z-10">Candidate B</span>
                    <div className="flex-grow z-10"></div>
                    <span className="text-white font-bold z-10">55%</span>
                  </div>
                </div>
                <div className="mt-6">
                  <button className="w-full py-3 bg-accent hover:bg-accent/90 text-white font-bold rounded-lg shadow-lg transition-colors">
                    Submit Vote
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
