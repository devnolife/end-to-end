import React from 'react';

function TestModern() {
  return (
    <div className="min-h-screen bg-white relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-gradient-to-br from-purple-100 to-pink-100 opacity-50"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-gradient-to-tr from-blue-100 to-cyan-100 opacity-50"></div>
      </div>

      <div className="min-h-screen flex items-center justify-center py-12 px-4 relative z-10">
        <div className="max-w-md w-full space-y-8 animate-fade-in-up">
          {/* Header Section */}
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-black rounded-2xl mb-6 shadow-lg">
              <span className="text-2xl">✨</span>
            </div>
            <h2 className="text-4xl font-bold text-black mb-2">
              Modern Design Test! 🚀
            </h2>
            <p className="text-gray-600 text-lg">
              Ini adalah test untuk memastikan desain modern Gen Z sudah berjalan
            </p>
          </div>

          {/* Test Card */}
          <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 space-y-6">
            <h3 className="text-xl font-semibold text-black">Design Features:</h3>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                Rounded corners (rounded-3xl) ✓
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                Shadow effects (shadow-xl) ✓
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                Gradient backgrounds ✓
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                Modern typography ✓
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                Emojis untuk Gen Z vibes ✓
              </li>
            </ul>
            
            <button className="w-full bg-black text-white py-3 px-6 rounded-xl font-semibold text-lg hover:bg-gray-800 focus:outline-none transition-all duration-300 transform hover:scale-[1.02] shadow-lg hover:shadow-xl">
              Modern Button Test 🎯
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TestModern;

