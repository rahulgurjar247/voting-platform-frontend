import React from 'react';
import { FaLock, FaEye, FaBolt, FaUsers, FaShieldAlt, FaCheckCircle } from 'react-icons/fa';

const Features = () => {
  const features = [
    {
      icon: <FaLock className="text-3xl text-primary" />,
      title: "Bank-Grade Security",
      description: "End-to-end 256-bit encryption ensures your voting data remains completely secure and immutable.",
      bgColor: "bg-blue-50"
    },
    {
      icon: <FaEye className="text-3xl text-secondary" />,
      title: "Full Transparency",
      description: "Verifiable results with complete audit trails while maintaining voter anonymity.",
      bgColor: "bg-cyan-50"
    },
    {
      icon: <FaBolt className="text-3xl text-accent" />,
      title: "Lightning Fast",
      description: "Instant vote counting and real-time result visualization with zero delays.",
      bgColor: "bg-orange-50"
    },
    {
      icon: <FaUsers className="text-3xl text-purple-500" />,
      title: "Universal Accessibility",
      description: "Vote from any device anywhere in the world. Fully compliant with WCAG accessibility standards.",
      bgColor: "bg-purple-50"
    },
    {
      icon: <FaShieldAlt className="text-3xl text-danger" />,
      title: "Fraud Prevention",
      description: "Advanced identity verification and double-voting prevention mechanisms.",
      bgColor: "bg-red-50"
    },
    {
      icon: <FaCheckCircle className="text-3xl text-success" />,
      title: "99.9% Uptime",
      description: "Enterprise-grade infrastructure ensuring your elections run smoothly without interruptions.",
      bgColor: "bg-green-50"
    }
  ];

  return (
    <section id="features" className="py-20 bg-white transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-primary-light uppercase tracking-wide mb-2">Why Choose VoteSphere</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
            Next-Generation Voting Infrastructure
          </h3>
          <p className="text-lg text-gray-600">
            We provide everything you need to run secure, transparent, and efficient elections of any scale.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group"
            >
              <div className={`w-14 h-14 rounded-xl ${feature.bgColor} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                {feature.icon}
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h4>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
