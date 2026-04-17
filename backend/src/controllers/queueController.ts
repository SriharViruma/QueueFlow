import { Response } from 'express';
import Queue from '../models/Queue';
import Department from '../models/Department';
import { AuthRequest } from '../types';

export const getQueueByDepartment = async (req: AuthRequest, res: Response) => {
  try {
    const { departmentId } = req.params;

    const queue = await Queue.find({ departmentId, status: 'waiting' })
      .populate('patientId', 'name email')
      .sort('position');

    res.status(200).json(queue);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const joinQueue = async (req: AuthRequest, res: Response) => {
  try {
    const { departmentId } = req.body;
    const patientId = req.user?.id;

    if (!departmentId) {
      return res.status(400).json({ message: 'Please provide departmentId' });
    }

    const department = await Department.findById(departmentId);
    if (!department) {
      return res.status(400).json({ message: 'Department not found' });
    }

    let existingEntry = await Queue.findOne({
      departmentId,
      patientId,
      status: 'waiting',
    });

    if (existingEntry) {
      return res.status(400).json({ message: 'You are already in queue for this department' });
    }

    const lastEntry = await Queue.findOne({ departmentId }).sort('-tokenNumber');
    const tokenNumber = lastEntry ? lastEntry.tokenNumber + 1 : 1;

    const waitingCount = await Queue.countDocuments({ departmentId, status: 'waiting' });
    const position = waitingCount + 1;

    const queueEntry = new Queue({
      departmentId,
      patientId,
      tokenNumber,
      position,
      status: 'waiting',
    });

    await queueEntry.save();

    res.status(201).json({
      message: 'You have joined the queue',
      queue: await queueEntry.populate('patientId', 'name email'),
    });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const getQueuePosition = async (req: AuthRequest, res: Response) => {
  try {
    const { patientId, departmentId } = req.params;

    const queueEntry = await Queue.findOne({
      patientId,
      departmentId,
      status: 'waiting',
    }).populate('patientId', 'name email');

    if (!queueEntry) {
      return res.status(404).json({ message: 'You are not in queue for this department' });
    }

    res.status(200).json(queueEntry);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const servePatient = async (req: AuthRequest, res: Response) => {
  try {
    const { queueId } = req.params;

    const queueEntry = await Queue.findById(queueId);
    if (!queueEntry) {
      return res.status(404).json({ message: 'Queue entry not found' });
    }

    if (queueEntry.status === 'served') {
      return res.status(400).json({ message: 'Patient already served' });
    }

    queueEntry.status = 'served';
    queueEntry.servedAt = new Date();
    await queueEntry.save();

    const waitingQueue = await Queue.find({
      departmentId: queueEntry.departmentId,
      status: 'waiting',
    }).sort('position');

    for (let i = 0; i < waitingQueue.length; i++) {
      waitingQueue[i].position = i + 1;
      await waitingQueue[i].save();
    }

    res.status(200).json({
      message: 'Patient marked as served',
      queue: queueEntry,
    });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};
