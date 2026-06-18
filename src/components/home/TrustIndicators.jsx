import React, { useState, useEffect } from 'react';
import { FaShieldAlt, FaCertificate, FaGlobe } from 'react-icons/fa';

const Counter = ({ end, duration, suffix = '' }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [end, duration]);

  return <span className="font-bold">{count}{suffix}</span>;
};

const TrustIndicators = () => {
  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-800/50 border-y border-gray-200 dark:border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">About VoteSphere</h2>
          <p className="text-gray-600 dark:text-gray-400">Our platform meets the highest standards of security and compliance.</p>
        </div>

        <div className="text-center mb-12 max-w-4xl mx-auto">
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            VoteSphere is designed to simplify digital elections for schools,
            colleges, and universities. It ensures that each student votes only
            once, administrators can manage elections effortlessly, and results
            are generated with complete transparency.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-8 md:gap-16 mb-16">
          <div className="flex flex-col items-center opacity-70 hover:opacity-100 transition-opacity grayscale hover:grayscale-0">
            <FaShieldAlt className="text-4xl text-gray-400 dark:text-gray-500 mb-2" />
            <span className="text-sm font-semibold text-gray-500 dark:text-gray-400">256-bit SSL</span>
          </div>
          <div className="flex flex-col items-center opacity-70 hover:opacity-100 transition-opacity grayscale hover:grayscale-0">
            <FaCertificate className="text-4xl text-gray-400 dark:text-gray-500 mb-2" />
            <span className="text-sm font-semibold text-gray-500 dark:text-gray-400">ISO 27001</span>
          </div>
          <div className="flex flex-col items-center opacity-70 hover:opacity-100 transition-opacity grayscale hover:grayscale-0">
            <FaGlobe className="text-4xl text-gray-400 dark:text-gray-500 mb-2" />
            <span className="text-sm font-semibold text-gray-500 dark:text-gray-400">GDPR Compliant</span>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-gray-200 dark:divide-gray-700">
          <div className="flex flex-col">
            <span className="text-4xl font-extrabold text-primary-light mb-2">
              <Counter end={10} duration={2000} suffix="M+" />
            </span>
            <span className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">Votes Cast</span>
          </div>
          <div className="flex flex-col">
            <span className="text-4xl font-extrabold text-secondary mb-2">
              <Counter end={5000} duration={2000} suffix="+" />
            </span>
            <span className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">Elections</span>
          </div>
          <div className="flex flex-col">
            <span className="text-4xl font-extrabold text-success mb-2">
              <Counter end={99} duration={2000} suffix=".9%" />
            </span>
            <span className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">Uptime</span>
          </div>
          <div className="flex flex-col">
            <span className="text-4xl font-extrabold text-accent mb-2">
              <Counter end={120} duration={2000} suffix="+" />
            </span>
            <span className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">Countries</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustIndicators;
