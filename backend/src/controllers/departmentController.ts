import { Response } from 'express';
import Department from '../models/Department';
import User from '../models/User';
import { AuthRequest } from '../types';

export const getDepartments = async (req: AuthRequest, res: Response) => {
  try {
    const departments = await Department.find().populate('doctors', 'name email');
    res.status(200).json(departments);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const createDepartment = async (req: AuthRequest, res: Response) => {
  try {
    const { name, description } = req.body;

    if (!name) {
      return res.status(400).json({ message: 'Please provide department name' });
    }

    let department = await Department.findOne({ name });
    if (department) {
      return res.status(400).json({ message: 'Department already exists' });
    }

    department = new Department({
      name,
      description: description || '',
    });

    await department.save();

    res.status(201).json({
      message: 'Department created successfully',
      department,
    });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const addDoctorToDepartment = async (req: AuthRequest, res: Response) => {
  try {
    const { email, departmentId } = req.body;
    console.log('addDoctorToDepartment called with:', { email, departmentId });

    if (!email || !departmentId) {
      return res.status(400).json({ message: 'Please provide email and departmentId' });
    }

    const department = await Department.findById(departmentId);
    if (!department) {
      return res.status(400).json({ message: 'Department not found' });
    }

    const doctor = await User.findOne({ email, role: 'doctor' });
    console.log('Doctor found:', doctor ? doctor.email : 'NOT FOUND');
    if (!doctor) {
      return res.status(400).json({ message: 'Doctor not found with that email' });
    }

    if (department.doctors.includes(doctor._id)) {
      return res.status(400).json({ message: 'Doctor already in this department' });
    }

    department.doctors.push(doctor._id);
    doctor.departmentId = departmentId;

    await department.save();
    await doctor.save();

    const populatedDept = await department.populate('doctors', 'name email');
    console.log('Department after save:', populatedDept);

    res.status(200).json({
      message: 'Doctor added to department',
      department: populatedDept,
    });
  } catch (error) {
    console.error('Error in addDoctorToDepartment:', error);
    res.status(500).json({ message: (error as Error).message });
  }
};
