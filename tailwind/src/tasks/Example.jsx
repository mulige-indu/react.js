import React, { useState } from 'react';
import { FaHtml5, FaCss3Alt, FaJs, FaUniversalAccess } from 'react-icons/fa';

const Example = () => {
  const [darkMode, setDarkMode] = useState(true);

  const subjects = [
    { name: 'HTML', icon: <FaHtml5 className="text-orange-500 text-xl" /> },
    { name: 'CSS', icon: <FaCss3Alt className="text-green-500 text-xl" /> },
    { name: 'Javascript', icon: <FaJs className="text-yellow-500 text-xl" /> },
    { name: 'Accessibility', icon: <FaUniversalAccess className="text-pink-500 text-xl" /> },
  ];
 
  return (
    <div className='bg-[#2c2f4a] text-white min-h-screen flex items-center justify-center '>
      <div className="w-full max-w-4xl p-6">
        <div className="flex justify-end mb-6">
        </div>
        <h1 className="text-3xl  font-semibold mb-2">
          Welcome to the <span className="font-bold">Frontend Quiz!</span>
        </h1>
        <p className="text-gray-400 mb-8">Pick a subject to get started.</p>

        <div className="space-y-4">
          {subjects.map((subject, index) => (
            <button
              key={index}
              className="w-full flex items-center gap-4 px-5 py-4 rounded-xl bg-gray-800 hover:bg-gray-700"
            >
              <div className="bg-white p-2 rounded-lg">{subject.icon}</div>
              <span className="text-lg font-medium">{subject.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Example;
