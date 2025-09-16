import React, { useState } from 'react';
import { api } from '../utils/axios';
import { encryptFrontend } from '../utils/crypto';

import { useNavigate } from 'react-router-dom';

const StudentForm: React.FC = () => {


     const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    dob: '',
    gender: '',
    address: '',
    course: '',
    password: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Encrypt password before sending to backend
    const encryptedPassword = encryptFrontend(form.password);

    try {
      await api.post('/register', { ...form, password: encryptedPassword });
      alert('Student registered successfully');
      setForm({
        fullName: '',
        email: '',
        phone: '',
        dob: '',
        gender: '',
        address: '',
        course: '',
        password: '',
      });

      navigate("/")
    } catch (err) {
      console.error(err);
      alert('Error registering student');
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-lg w-96">
        <h2 className="text-2xl font-bold mb-6 text-center">Student Registration</h2>

        {['fullName', 'email', 'phone', 'dob', 'address', 'course', 'password'].map((field) => (
          <div key={field} className="mb-4">
            <label className="block mb-1 text-gray-700 capitalize">{field.replace('dob', 'Date of Birth')}</label>
            <input 
              type={field === 'password' ? 'password' : field === 'dob' ? 'date' : 'text'}
              name={field}
              value={(form as any)[field]}
              onChange={handleChange}
              className="w-full p-2 border border-gray-300 rounded"
              required
            />
          </div>
        ))}

        <div className="mb-4">
          <label className="block mb-1 text-gray-700">Gender</label>
          <select name="gender" value={form.gender} onChange={handleChange} className="w-full p-2 border border-gray-300 rounded" required>
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <button className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600 transition">
          Register
        </button>
      </form>
    </div>
  );
};

export default StudentForm;
