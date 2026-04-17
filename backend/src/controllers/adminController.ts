import { Response } from 'express';
import User from '../models/User';
import Queue from '../models/Queue';
import { AuthRequest } from '../types';

export const getAllDoctors = async (req: AuthRequest, res: Response) => {
  try {
    const doctors = await User.find({ role: 'doctor' }).populate('departmentId', 'name');
    res.status(200).json(doctors);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const getAllAppointments = async (req: AuthRequest, res: Response) => {
  try {
    const appointments = await Queue.find()
      .populate('patientId', 'name email')
      .populate('departmentId', 'name')
      .sort('-createdAt');

    res.status(200).json(appointments);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const getQueueAdmin = async (req: AuthRequest, res: Response) => {
  try {
    const { departmentId } = req.params;

    const queue = await Queue.find({ departmentId })
      .populate('patientId', 'name email')
      .populate('departmentId', 'name')
      .sort('position');

    res.status(200).json(queue);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const updateQueueStatus = async (req: AuthRequest, res: Response) => {
  try {
    const { queueId } = req.params;
    const { status } = req.body;

    if (!['waiting', 'served'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const queueEntry = await Queue.findById(queueId);
    if (!queueEntry) {
      return res.status(404).json({ message: 'Queue entry not found' });
    }

    queueEntry.status = status;
    if (status === 'served') {
      queueEntry.servedAt = new Date();
    }

    await queueEntry.save();

    res.status(200).json({
      message: 'Queue status updated',
      queue: queueEntry,
    });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};
