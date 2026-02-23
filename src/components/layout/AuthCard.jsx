import React from 'react';

const AuthCard = ({ children, isSignUpMode = false }) => {
  return (
    <div className={`
      bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-[0_10px_40px_-15px_rgba(0,0,0,0.1)]
      w-full max-w-md md:max-w-3xl overflow-hidden relative
      animate-fade-in-up transition-colors duration-300
      ${isSignUpMode ? 'md:border-l-8 md:border-primary-green' : ''}
    `}>
       {isSignUpMode && (
          <div className="hidden md:block absolute top-0 right-0 w-1/2 h-full bg-secondary-bg dark:bg-gray-700/20 -z-10 skew-x-12 transform origin-top-right opacity-50"></div>
       )}
      <div className={isSignUpMode ? 'md:w-full' : ''}>
        {children}
      </div>
    </div>
  );
};

export default AuthCard;