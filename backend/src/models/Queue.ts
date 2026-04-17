import { Schema, model } from 'mongoose';
import { IQueue } from '../types';

const queueSchema = new Schema<IQueue>(
  {
    departmentId: {
      type: Schema.Types.ObjectId,
      ref: 'Department',
      required: [true, 'Department is required'],
    },
    patientId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Patient is required'],
    },
    tokenNumber: {
      type: Number,
      required: [true, 'Token number is required'],
    },
    position: {
      type: Number,
      required: [true, 'Position is required'],
    },
    status: {
      type: String,
      enum: ['waiting', 'served'],
      default: 'waiting',
    },
    servedAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

// Compound index for department queue ordering
queueSchema.index({ departmentId: 1, position: 1 });

export default model<IQueue>('Queue', queueSchema);
