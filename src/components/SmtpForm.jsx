import React, { useState } from 'react';
import axios from 'axios';

const SmtpForm = ({ onSuccess }) => {
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    fromEmail: '',
    toEmail: '',
    smtpHost: '',
    port: '587',
    securityProtocol: 'TLS',
    appPassword: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === 'securityProtocol') {
      const newPort = value === 'TLS' ? '587' : '465';
      setFormData((prev) => ({
        ...prev,
        [name]: value,
        port: newPort,
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        'http://localhost:5000/api/smtp',
        formData,
        {
          withCredentials: true,
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );

      if (res.status === 201) {
        setFormData({
          name: '',
          fromEmail: '',
          toEmail: '',
          smtpHost: '',
          port: '587',
          securityProtocol: 'TLS',
          appPassword: '',
        });
        setIsFormVisible(false); // Hide form after success
        if (onSuccess) onSuccess();
      } else {
        console.error('Failed to add SMTP record');
      }
    } catch (error) {
      console.error('Error submitting SMTP config:', error.response?.data || error.message);
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-8">
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <button
          onClick={() => setIsFormVisible(!isFormVisible)}
          className="w-full text-left p-4 bg-gray-100 hover:bg-gray-200 focus:outline-none flex justify-between items-center transition-all duration-300"
        >
          <span className="text-lg font-semibold text-gray-800">Add New SMTP Config</span>
          <svg
            className={`w-5 h-5 text-gray-600 transform transition-transform duration-300 ${isFormVisible ? 'rotate-180' : ''}`}
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        {isFormVisible && (
          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input
                type="text"
                name="name"
                placeholder="Name"
                value={formData.name}
                onChange={handleChange}
                className="border border-gray-300 p-3 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
              <input
                type="email"
                name="fromEmail"
                placeholder="From Email"
                value={formData.fromEmail}
                onChange={handleChange}
                className="border border-gray-300 p-3 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
              <input
                type="email"
                name="toEmail"
                placeholder="To Email"
                value={formData.toEmail}
                onChange={handleChange}
                className="border border-gray-300 p-3 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
              <input
                type="text"
                name="smtpHost"
                placeholder="SMTP Host"
                value={formData.smtpHost}
                onChange={handleChange}
                className="border border-gray-300 p-3 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
              <input
                type="number"
                name="port"
                placeholder="Port"
                value={formData.port}
                onChange={handleChange}
                className="border border-gray-300 p-3 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
              <input
                type="password"
                name="appPassword"
                placeholder="App Password"
                value={formData.appPassword}
                onChange={handleChange}
                className="border border-gray-300 p-3 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
              <div className="flex items-center space-x-4 md:col-span-2">
                <span className="text-gray-700 font-medium">Security Protocol:</span>
                <select
                  name="securityProtocol"
                  value={formData.securityProtocol}
                  onChange={handleChange}
                  className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="TLS">TLS</option>
                  <option value="SSL">SSL</option>
                </select>
              </div>
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition-colors duration-200"
            >
              Save Config
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default SmtpForm;