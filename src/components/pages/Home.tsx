import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const Home: React.FC = () => {
  const { isAuthenticated, user } = useAuth();

  return (
    <div className="text-center">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">
          Welcome to E-Commerce Platform
        </h1>
        
        {isAuthenticated ? (
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Hello, {user?.name}!
            </h2>
            <p className="text-gray-600 mb-6">
              You are successfully logged in. Ready to start your e-commerce journey?
            </p>
            <div className="space-x-4">
              <Link
                to="/dashboard"
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-md font-medium inline-block"
              >
                Go to Dashboard
              </Link>
              <Link
                to="/products"
                className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-3 rounded-md font-medium inline-block"
              >
                Browse Products
              </Link>
            </div>
          </div>
        ) : (
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <p className="text-xl text-gray-600 mb-8">
              Your one-stop shop for everything you need. 
              Join thousands of satisfied customers today!
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="p-4 border rounded-lg">
                <div className="text-2xl mb-2">🛍️</div>
                <h3 className="font-semibold mb-2">Wide Selection</h3>
                <p className="text-sm text-gray-600">Thousands of products to choose from</p>
              </div>
              <div className="p-4 border rounded-lg">
                <div className="text-2xl mb-2">🚚</div>
                <h3 className="font-semibold mb-2">Fast Delivery</h3>
                <p className="text-sm text-gray-600">Quick and reliable shipping</p>
              </div>
              <div className="p-4 border rounded-lg">
                <div className="text-2xl mb-2">💳</div>
                <h3 className="font-semibold mb-2">Secure Payment</h3>
                <p className="text-sm text-gray-600">Safe and secure transactions</p>
              </div>
            </div>
            
            <div className="space-x-4">
              <Link
                to="/register"
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-md font-medium inline-block"
              >
                Get Started
              </Link>
              <Link
                to="/login"
                className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-3 rounded-md font-medium inline-block"
              >
                Sign In
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;