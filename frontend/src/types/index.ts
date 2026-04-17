export interface User {
  id: string;
  name: string;
  email: string;
  role: 'patient' | 'doctor' | 'admin';
  departmentId?: string;
}

export interface Department {
  _id: string;
  name: string;
  description: string;
  doctors: string[];
}

export interface QueueItem {
  _id: string;
  departmentId: string;
  patientId: string;
  tokenNumber: number;
  position: number;
  status: 'waiting' | 'served';
  createdAt: string;
  servedAt?: string;
}

export interface AuthResponse {
  message: string;
  token: string;
  user: User;
}
