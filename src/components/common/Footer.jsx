import React from 'react';
import { Link } from 'react-router-dom';
import { FaVoteYea, FaGithub, FaFacebook, FaLinkedin} from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-white text-gray-900 pt-12 pb-8 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center space-x-2 mb-4">
              <FaVoteYea className="text-primary-light text-2xl" />
              <span className="font-bold text-xl">VoteSphere</span>
            </Link>
            <p className="text-gray-600 text-sm mb-4">
              Secure Voting for Digital Future. The most reliable and transparent platform for online elections.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-500 hover:text-blue-600 transition-colors"><FaFacebook /></a>
              <a href="#" className="text-gray-500 hover:text-blue-600 transition-colors"><FaLinkedin /></a>
              <a href="#" className="text-gray-500 hover:text-blue-900 transition-colors"><FaGithub /></a>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4 text-gray-900">Platform</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link to="/#features" className="hover:text-blue-600 transition-colors">Features</Link></li>
              <li><Link to="/security" className="hover:text-blue-600 transition-colors">Security</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4 text-gray-900">Resources</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link to="/guides" className="hover:text-blue-600 transition-colors">Guides</Link></li>
              <li><Link to="/help" className="hover:text-blue-600 transition-colors">Help Center</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4 text-gray-900">Legal</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link to="/privacy" className="hover:text-blue-600 transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-blue-600 transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} VoteSphere. All rights reserved.
          </p>
          <div className="flex items-center mt-4 md:mt-0 space-x-2 text-sm text-gray-500">
            <span>Built with security in mind.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
