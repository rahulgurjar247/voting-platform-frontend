// import React, { useState } from 'react';
// import { Link, useLocation, useNavigate } from 'react-router-dom';
// import { useAuth } from '../../context/AuthContext'
// import { useTheme } from '../../context/ThemeContext';
// import { FaVoteYea, FaSun, FaMoon, FaTimes, FaBars, FaUserCircle } from 'react-icons/fa';

// const Navbar = () => {
//   const { user, logout, isAdmin } = useAuth();
//   const { LightMode, toggleTheme } = useTheme();
//   const location = useLocation();
//   const navigate = useNavigate();
//   const [isOpen, setIsOpen] = useState(false);
//   const [dropdownOpen, setDropdownOpen] = useState(false);

//   const isActive = (path) => location.pathname === path;

//   const handleLogout = () => {
//     logout();
//     navigate('/');
//     setDropdownOpen(false);
//   };

//   const navLinks = [
//     { name: 'Home', path: '/' },
//     { name: 'About', path: '/about' },
//     { name: 'Features', path: '/features' },  
//   ];

//   if (user) {
//     if (isAdmin) {
//       navLinks.push({ name: 'Admin', path: '/admin' });
//     } else {
//       navLinks.push({ name: 'Dashboard', path: '/dashboard' });
//     }
//   }

//   return (
//     <nav className="bg-white dark:bg-gray-800 shadow-md sticky top-0 z-50">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between h-16">
//           <div className="flex items-center">
//             <Link to="/" className="flex items-center space-x-2">
//               <FaVoteYea className="text-primary-light text-2xl" />
//               <span className="font-bold text-xl text-gray-900 dark:text-white">VoteSphere</span>
//             </Link>
//           </div>

//           {/* Desktop Menu */}
//           <div className="hidden md:flex items-center space-x-8">
//             {navLinks.map((link) => (
//               <Link
//                 key={link.name}
//                 to={link.path}
//                 className={`${
//                   isActive(link.path)
//                     ? 'text-primary-light font-semibold border-b-2 border-primary-light'
//                     : 'text-gray-600 dark:text-gray-300 hover:text-primary-light dark:hover:text-primary-light'
//                 } transition-colors duration-200 py-2`}
//               >
//                 {link.name}
//               </Link>
//             ))}

//             <button
//               onClick={toggleTheme}
//               className="text-gray-600 dark:text-gray-300 hover:text-primary-light dark:hover:text-primary-light p-2 rounded-full transition-colors"
//               aria-label="Toggle light mode"
//             >
//               {LightMode ? <FaSun className="text-xl" /> : <FaMoon className="text-xl" />}
//             </button>

//             {user ? (
//               <div className="relative">
//                 <button
//                   onClick={() => setDropdownOpen(!dropdownOpen)}
//                   className="flex items-center space-x-2 text-gray-600 dark:text-gray-300 hover:text-primary-light dark:hover:text-primary-light focus:outline-none"
//                 >
//                   <FaUserCircle className="text-2xl" />
//                   <span>{user.name}</span>
//                 </button>
//                 {dropdownOpen && (
//                   <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-md shadow-lg py-1 border dark:border-gray-700">
//                     <button
//                       onClick={handleLogout}
//                       className="block w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
//                     >
//                       Logout
//                     </button>
//                   </div>
//                 )}
//               </div>
//             ) : (
//               <div className="flex space-x-4">
//                 <Link
//                   to="/login"
//                   className="text-primary-light font-medium hover:text-primary-dark transition-colors py-2"
//                 >
//                   Log in
//                 </Link>
//                 <Link
//                   to="/register"
//                   className="bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-md font-medium transition-colors shadow-sm"
//                 >
//                   Sign up
//                 </Link>
//               </div>
//             )}
//           </div>

//           {/* Mobile menu button */}
//           <div className="md:hidden flex items-center space-x-4">
//             <button
//               onClick={toggleTheme}
//               className="text-gray-600 dark:text-gray-300 hover:text-primary-light p-2"
//             >
//               {LightMode ? <FaSun /> : <FaMoon />}
//             </button>
//             <button
//               onClick={() => setIsOpen(!isOpen)}
//               className="text-gray-600 dark:text-gray-300 hover:text-primary-light p-2 focus:outline-none"
//             >
//                isOpen ? <FaTimes className="text-2xl" /> : <FaBars className="text-2xl" />
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Mobile Menu */}
//       {isOpen && (
//         <div className="md:hidden bg-white dark:bg-gray-800 shadow-xl border-t dark:border-gray-700">
//           <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
//             {navLinks.map((link) => (
//               <Link
//                 key={link.name}
//                 to={link.path}
//                 onClick={() => setIsOpen(false)}
//                 className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-200 hover:text-primary-light hover:bg-gray-50 dark:hover:bg-gray-700"
//               >
//                 {link.name}
//               </Link>
//             ))}
//             {user ? (
//               <button
//                 onClick={() => {
//                   handleLogout();
//                   setIsOpen(false);
//                 }}
//                 className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-danger hover:bg-gray-50 dark:hover:bg-gray-700"
//               >
//                 Logout
//               </button>
//             ) : (
//               <>
//                 <Link
//                   to="/login"
//                   onClick={() => setIsOpen(false)}
//                   className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-200 hover:text-primary-light hover:bg-gray-50 dark:hover:bg-gray-700"
//                 >
//                   Log in
//                 </Link>
//                 <Link
//                   to="/register"
//                   onClick={() => setIsOpen(false)}
//                   className="block px-3 py-2 rounded-md text-base font-medium text-primary-light hover:bg-gray-50 dark:hover:bg-gray-700"
//                 >
//                   Sign up
//                 </Link>
//               </>
//             )}
//           </div>
//         </div>
//       )}
//     </nav>
//   );
// };

// export default Navbar;
// Navbar.jsx
// Theme-related code completely removed

import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import {
  FaVoteYea,
  FaBars,
  FaTimes,
  FaUserCircle,
} from "react-icons/fa";

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  // Check active route
  const isActive = (path) => location.pathname === path;

  // Logout handler
  const handleLogout = () => {
    logout();
    navigate("/");
    setDropdownOpen(false);
    setIsOpen(false);
  };

  // Navigation links
  let navLinks = [];
  if (!user) {
    navLinks = [
      { name: "Home", path: "/" },
      { name: "About", path: "/about" },
      { name: "Features", path: "/features" },
    ];
  } else {
    if (isAdmin) {
      navLinks.push({ name: "Admin", path: "/admin" });
    } else {
      navLinks.push({ name: "Dashboard", path: "/dashboard" });
    }
  }

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <FaVoteYea className="text-primary-light text-2xl" />
            <span className="font-bold text-xl text-gray-900">
              VoteSphere
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`py-2 transition-colors duration-200 ${isActive(link.path)
                    ? "text-primary-light font-semibold border-b-2 border-primary-light"
                    : "text-gray-600 hover:text-primary-light"
                  }`}
              >
                {link.name}
              </Link>
            ))}

            {/* User Section */}
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center space-x-2 text-gray-600 hover:text-primary-light focus:outline-none"
                >
                  <FaUserCircle className="text-2xl" />
                  <span>{user.name}</span>
                </button>

                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 border border-gray-200">
                    <button
                      onClick={handleLogout}
                      className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex space-x-4">
                <Link
                  to="/login"
                  className="text-primary-light font-medium hover:text-primary-dark transition-colors py-2"
                >
                  Log in
                </Link>

                <Link
                  to="/register"
                  className="bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-md font-medium transition-colors shadow-sm"
                >
                  Sign up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-primary-light p-2 focus:outline-none"
              aria-label="Toggle menu"
            >
              {isOpen ? (
                <FaTimes className="text-2xl" />
              ) : (
                <FaBars className="text-2xl" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-xl border-t border-gray-200">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-medium ${isActive(link.path)
                    ? "text-primary-light bg-blue-50"
                    : "text-gray-700 hover:text-primary-light hover:bg-gray-50"
                  }`}
              >
                {link.name}
              </Link>
            ))}

            {user ? (
              <button
                onClick={handleLogout}
                className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-red-600 hover:bg-red-50"
              >
                Logout
              </button>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-primary-light hover:bg-gray-50"
                >
                  Log in
                </Link>

                <Link
                  to="/register"
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-2 rounded-md text-base font-medium text-primary-light hover:bg-blue-50"
                >
                  Sign up
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;