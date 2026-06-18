import React from 'react';
const About = () => {
  return (
    <section className="py-16 bg-gray-50 border-y border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">About VoteSphere</h2>
          <p className="text-gray-600 leading-relaxed max-w-5xl mx-auto">
            VoteSphere is a secure and transparent digital voting platform designed to modernize the election process for schools, colleges, universities, and organizations.
            Built with a focus on simplicity, trust, and efficiency, VoteSphere enables administrators to create and manage elections while allowing students to cast their votes online in a safe and reliable environment.
            Traditional paper-based elections are time-consuming, costly, and prone to errors. VoteSphere digitizes the entire process, reducing manual effort while improving transparency and accuracy.
            Whether it's a student council election, club leadership vote, or organizational poll, VoteSphere offers a dependable platform for conducting elections with confidence.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;