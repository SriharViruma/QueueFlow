import { Request } from 'express';
import { Document, Types } from 'mongoose';

export interface AuthRequest extends Request {
  user?: {
    id: string;
    role: 'patient' | 'doctor' | 'admin';
  };
}

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  role: 'patient' | 'doctor' | 'admin';
  departmentId?: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
  matchPassword(enteredPassword: string): Promise<boolean>;
  isModified(path?: string): boolean;
}

export interface IDepartment extends Document {
  name: string;
  description: string;
  doctors: Types.ObjectId[];
  createdAt: Date;
  updatedAt: Date;
}

export interface IQueue extends Document {
  departmentId: Types.ObjectId;
  patientId: Types.ObjectId;
  tokenNumber: number;
  position: number;
  status: 'waiting' | 'served';
  createdAt: Date;
  servedAt?: Date;
  updatedAt: Date;
}
