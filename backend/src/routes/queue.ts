import { Router } from 'express';
import { auth, roleCheck } from '../middleware/auth';
import {
  getQueueByDepartment,
  joinQueue,
  getQueuePosition,
  servePatient,
} from '../controllers/queueController';

const router = Router();

router.get('/:departmentId', getQueueByDepartment);
router.post('/join', auth, roleCheck(['patient']), joinQueue);
router.get('/:patientId/:departmentId', auth, getQueuePosition);
router.post('/:queueId/serve', auth, roleCheck(['doctor']), servePatient);

export default router;
