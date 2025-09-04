import React from 'react';
import { useNavigate } from 'react-router-dom';
import Nav from './Nav'; // Adjust path if needed

const Option = () => {
  const navigate = useNavigate();

  const options = [
    {
      name: 'Uganda Bundle',
      short: 'UG',
      color: 'bg-indigo-600',
      path: '/lm/status',
    },
    {
      name: 'Tanzania Bundle',
      short: 'TZ',
      color: 'bg-red-600',
      path: '/vodacom/status',
    },
  ];

  return (
    <div className="min-h-screen ">
      {/* Navigation Bar */}
      <Nav />

      {/* White Card Section */}
      <div className="bg-white rounded-xl border-gray-200 border  p-6 m-6">
        <h1 className="text-xl font-semibold text-gray-800 mb-6">
          Select Bundle Portal
        </h1>

        <div className="flex flex-col sm:flex-row gap-5">
          {options.map((opt) => (
            <div
              key={opt.short}
              onClick={() => navigate(opt.path)}
              className="flex items-center gap-4 p-3 border bg-zinc-50 border-gray-300 rounded-lg cursor-pointer hover:shadow transition"
            >
              <div
                className={`px-1 py-1 flex items-center justify-center rounded-full text-white font-bold text-sm ${opt.color}`}
              >
                {opt.short}
              </div>
              <div className="text-gray-700 font-medium">{opt.name}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Option;






// <iframe src="https://skybox.blockadelabs.com/e/8302d21fe25688487ae8e2ec6be909b9" width=700 height=700 style="border:0;" allow="fullscreen"></iframe>