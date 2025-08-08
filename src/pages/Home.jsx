import React from 'react';

const SignIn = () => {
  const handleGoogleLogin = () => {
    window.open('http://localhost:5000/api/auth/google');
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white shadow-lg p-10 rounded-lg text-center">
        <h1 className="text-3xl font-bold mb-6">Welcome to SMTP Dashboard</h1>
        <button
          onClick={handleGoogleLogin}
          className="bg-red-500 hover:bg-red-600 text-white py-2 px-6 rounded"
        >
          Sign in with Google
        </button>
      </div>
    </div>
  );
};

export default SignIn;
