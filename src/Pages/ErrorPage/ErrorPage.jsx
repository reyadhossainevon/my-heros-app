import React from 'react';
import errorImage from '../../assets/error-404.png';

const ErrorPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4 text-center">
     
      <img
        src={errorImage}
        alt="404 Page Not Found"
        className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg mb-8 object-contain"
      />

      <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-800 mb-4">
        Oops! Page Not Found
      </h1>

      <p className="text-lg sm:text-xl text-gray-600 mb-8 max-w-md">
        The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
      </p>

      <a
        href="/"
        className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-lg transition-colors shadow-md hover:shadow-lg"
      >
        Go Back Home
      </a>
    </div>
  );
};

export default ErrorPage;