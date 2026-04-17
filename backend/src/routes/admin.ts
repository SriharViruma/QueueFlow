import { Router } from 'express';
import { auth, roleCheck } from '../middleware/auth';
import {
  getAllDoctors,
  getAllAppointments,
  getQueueAdmin,
  updateQueueStatus,
} from '../controllers/adminController';

const router = Router();

router.get('/doctors', auth, roleCheck(['admin']), getAllDoctors);
router.get('/appointments', auth, roleCheck(['admin']), getAllAppointments);
router.get('/queue/:departmentId', auth, roleCheck(['admin']), getQueueAdmin);
router.put('/queue/:queueId', auth, roleCheck(['admin']), updateQueueStatus);

export default router;
