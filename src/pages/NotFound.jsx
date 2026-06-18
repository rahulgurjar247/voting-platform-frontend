import React from 'react';
import { Link } from 'react-router-dom';
import { FaExclamationTriangle } from 'react-icons/fa';

const NotFound = () => {
  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-4 sm:px-6 lg:px-8 text-center">
      <div>
        <FaExclamationTriangle className="mx-auto h-24 w-24 text-accent mb-6 opacity-80" />
        <h1 className="text-9xl font-extrabold text-gray-900 dark:text-white tracking-widest">404</h1>
        <div className="bg-primary px-2 text-sm rounded rotate-12 absolute -mt-14 ml-36 shadow-lg text-white">
          Page Not Found
        </div>
        <p className="mt-8 text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-md mx-auto">
          We couldn't find the page you're looking for. It might have been moved or doesn't exist.
        </p>
        <Link
          to="/"
          className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
