import mongoose, { Schema, Document } from 'mongoose';

export interface IStudent extends Document {
  fullName: string;
  email: string;
  phone: string;
  dob: Date;
  gender: string;
  address: string;
  course: string;
  password: string; // encrypted
}

const StudentSchema: Schema = new Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true },
  dob: { type: Date},
  gender: { type: String, required: true },
  address: { type: String, required: true },
  course: { type: String, required: true },
  password: { type: String, required: true },
});

export default mongoose.model<IStudent>('Student', StudentSchema);
