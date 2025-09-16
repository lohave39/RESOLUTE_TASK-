import { Request, Response } from 'express';
import Student, { IStudent } from '../models/Student';
import { encryptBackend, decryptBackend } from '../utils/crypto';
import bcrypt from 'bcryptjs';

import jwt from 'jsonwebtoken';

export const loginStudent = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    // Check if email and password exist
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const student = await Student.findOne({ email });
    if (!student) return res.status(400).json({ message: 'Invalid credentials' });

    // Decrypt backend password first
    const decryptedPassword = decryptBackend(student.password);

    const isMatch = await bcrypt.compare(password, decryptedPassword);
    if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

    // Generate JWT token
    const token = jwt.sign({ id: student._id }, process.env.JWT_SECRET as string, { expiresIn: '1h' });

    res.json({ success: true, token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Create Student
export const createStudent = async (req: Request, res: Response) => {
  try {
    const { fullName, email, phone, dob, gender, address, course, password } = req.body;

    // 1st level encryption (bcrypt for password)
    const hashedPassword = await bcrypt.hash(password, 10);

    // 2nd level encryption (backend)
    const encryptedPassword = encryptBackend(hashedPassword);

    const student = new Student({
      fullName,
      email,
      phone,
      dob,
      gender,
      address,
      course,
      password: encryptedPassword,
    });

    await student.save();
    res.status(201).json({ message: 'Student created successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Server Error', details: err });
  }
};

// Get All Students
export const getStudents = async (req: Request, res: Response) => {
  try {
    const students = await Student.find();
    res.status(200).json(students); // send encrypted passwords, frontend decrypts 2nd level
  } catch (err) {
    res.status(500).json({ error: 'Server Error', details: err });
  }
};

// Update Student
export const updateStudent = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { password, ...rest } = req.body;

    let updateData: any = { ...rest };

    if (password) {
      const hashedPassword = await bcrypt.hash(password, 10);
      updateData.password = encryptBackend(hashedPassword);
    }

    const updatedStudent = await Student.findByIdAndUpdate(id, updateData, { new: true });
    res.status(200).json({ message: 'Student updated', updatedStudent });
  } catch (err) {
    res.status(500).json({ error: 'Server Error', details: err });
  }
};

// Delete Student
export const deleteStudent = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await Student.findByIdAndDelete(id);
    res.status(200).json({ message: 'Student deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Server Error', details: err });
  }
};
