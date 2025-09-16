import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { api } from '../utils/axios';

const LoginForm: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      // Call backend login API
      const res = await api.post('/login', {
        email,
        password
      });

      if (res.data.success) {
        // Save token or flag in localStorage (optional)
        localStorage.setItem('token', res.data.token);


        // Navigate to students page
        navigate('/students');
        alert("Sucessfully Login")
      } else {
        alert('Invalid credentials');
      }
    } catch (err: any) {
      console.error(err);
      alert(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <form onSubmit={handleLogin} className="bg-white p-8 rounded-lg shadow-lg w-96">
        <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>

        <label className="block mb-2 text-gray-700">Email</label>
        <input 
          type="email" 
          value={email} 
          onChange={e => setEmail(e.target.value)}
          className="w-full p-2 mb-4 border border-gray-300 rounded" 
          required
        />

        <label className="block mb-2 text-gray-700">Password</label>
        <input 
          type="password" 
          value={password} 
          onChange={e => setPassword(e.target.value)}
          className="w-full p-2 mb-4 border border-gray-300 rounded"
          required
        />

        <button className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition">
          Login
        </button>
      </form>
    </div>
  );
};

export default LoginForm;
