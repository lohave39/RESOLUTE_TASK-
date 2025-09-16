import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import LoginForm from './components/LoginForm';
import StudentForm from './components/StudentForm';
import StudentList from './components/StudentList';

const App: React.FC = () => {
  return (
    <Router>
      <div className="bg-gray-50 min-h-screen">
        <nav className="bg-blue-500 p-4 text-white flex justify-around">
          <Link to="/">Login</Link>
          <Link to="/register">Register</Link>
          <Link to="/students">Students</Link>
        </nav>
        <Routes>
          <Route path="/" element={<LoginForm />} />
          <Route path="/register" element={<StudentForm />} />
          <Route path="/students" element={<StudentList />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
