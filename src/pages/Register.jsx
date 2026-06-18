// import React from 'react';
// import RegisterForm from '../components/auth/RegisterForm';

// const Register = () => {
//   return (
//     <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
//       {/* Background decorations */}
//       <div className="absolute top-0 left-0 -ml-20 -mt-20 w-64 h-64 rounded-full bg-secondary/10 blur-3xl"></div>
//       <div className="absolute bottom-0 right-0 -mr-20 -mb-20 w-64 h-64 rounded-full bg-accent/10 blur-3xl"></div>
      
//       <div className="relative z-10 w-full flex justify-center">
//         <RegisterForm />
//       </div>
//     </div>
//   );
// };

// export default Register;

import React from 'react';
import RegisterForm from '../components/auth/RegisterForm';

const Register = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      
      {/* Background Decorations */}
      <div className="absolute top-0 left-0 -ml-20 -mt-20 w-72 h-72 rounded-full bg-blue-100 blur-3xl"></div>

      <div className="absolute bottom-0 right-0 -mr-20 -mb-20 w-72 h-72 rounded-full bg-pink-100 blur-3xl"></div>

      {/* Register Form */}
      <div className="relative z-10 w-full flex justify-center">
        <RegisterForm />
      </div>
    </div>
  );
};

export default Register;