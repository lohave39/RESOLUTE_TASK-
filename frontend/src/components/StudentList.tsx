import React, { useEffect, useState } from 'react';
import { api } from '../utils/axios';
import { decryptFrontend } from '../utils/crypto';

interface Student {
  _id: string;
  fullName: string;
  email: string;
  phone: string;
  dob: string;
  gender: string;
  address: string;
  course: string;
  password: string; // encrypted
}

const StudentList: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([]);

  const fetchStudents = async () => {
    try {
      const res = await api.get('/students');
      const data = res.data.map((s: Student) => ({
        ...s,
        password: decryptFrontend(s.password),
      }));
      setStudents(data);
    } catch (err) {
      console.error(err);
    }
  };

  const deleteStudent = async (id: string) => {
    if (!window.confirm('Are you sure?')) return;
    try {
      await api.delete(`/student/${id}`);
      fetchStudents();
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h2 className="text-2xl font-bold mb-6">Student List</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded shadow">
          <thead>
            <tr className="bg-gray-200 text-left">
              {['Name', 'Email', 'Phone', 'DOB', 'Gender', 'Address', 'Course', 'Password', 'Actions'].map((head) => (
                <th key={head} className="p-2">{head}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s._id} className="border-t">
                <td className="p-2">{s.fullName}</td>
                <td className="p-2">{s.email}</td>
                <td className="p-2">{s.phone}</td>
                <td className="p-2">{s.dob.split('T')[0]}</td>
                <td className="p-2">{s.gender}</td>
                <td className="p-2">{s.address}</td>
                <td className="p-2">{s.course}</td>
                <td className="p-2">{s.password}</td>
                <td className="p-2 space-x-2">
                  <button className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600">Edit</button>
                  <button onClick={() => deleteStudent(s._id)} className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StudentList;
