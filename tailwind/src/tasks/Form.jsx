import React from "react";

const Form = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-green-50">
      <form className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">
      
        <h2 className="text-2xl font-semibold mb-6 text-gray-800">Contact Us</h2>
        
        <div className="flex gap-4 mb-4">
          <input
            type="text"
            placeholder="First Name"
            className="w-1/2 p-2 border rounded-lg"
            required
          />
           <input
            type="text"
            placeholder="Last Name"
            className="w-1/2 p-2 border rounded-lg "
            required
          />
        </div>
        
        <div className="mb-4">
          <input
            type="email"
            placeholder="Email Address"
            className="w-full p-2 border rounded-lg"
            required
          />
        </div>
        
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">Query Type</label>
          <div className="flex gap-4">
            <label className="flex items-center gap-2">
              <input type="radio" name="queryType" required />
              <span>General Enquiry</span>
            </label>
            <label className="flex items-center gap-2">
              <input type="radio" name="queryType" required />
              <span>Support Request</span>
            </label>
          </div>
        </div>
        
        <div className="mb-4">
          <textarea
            placeholder="Message"
            className="w-full p-2 border rounded-lg"
            rows="4"
            required
          ></textarea>
        </div>
        
        <div className="mb-4 flex items-center gap-2">
          <input type="checkbox" id="consent" required />
          <label htmlFor="consent" className="text-sm text-gray-700">
            I consent to being contacted by the team
          </label>
        </div>
        
        <button
          type="submit"
          className="w-full bg-green-600 text-white py-2 rounded-lg"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default Form