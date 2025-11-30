import React from "react";
import { useNavigate, Link } from "react-router-dom";
import { Lock, Home, ArrowLeft, LogIn } from "lucide-react";

function Unauthorized() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        {/* Icon */}
        <div className="flex justify-center mb-8">
          <div className="p-4 bg-yellow-100 rounded-full">
            <Lock className="w-16 h-16 text-yellow-600" />
          </div>
        </div>

        {/* Status Code */}
        <h1 className="text-7xl md:text-8xl font-bold bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text text-transparent mb-4">
          403
        </h1>

        {/* Error Message */}
        <h2 className="text-3xl font-bold text-gray-900 mb-3">Access Denied</h2>
        <p className="text-gray-600 text-lg mb-8">
          You don't have permission to access this resource. Admin privileges
          are required.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center mb-8">
          <Link
            to="/"
            className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-200"
          >
            <Home className="w-5 h-5" />
            Go Home
          </Link>
          <button
            onClick={() => navigate(-1)}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-gray-200 text-gray-800 rounded-lg font-semibold hover:bg-gray-300 transition-colors duration-200"
          >
            <ArrowLeft className="w-5 h-5" />
            Go Back
          </button>
        </div>

        {/* Authentication Info */}
        <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-gray-700 mb-3">
            Need access? Make sure you're logged in with the correct account.
          </p>
          <Link
            to="/login"
            className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-700 transition-colors"
          >
            <LogIn className="w-4 h-4" />
            Sign in with a different account
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Unauthorized;
