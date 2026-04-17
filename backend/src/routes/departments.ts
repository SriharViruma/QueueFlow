import { Router } from 'express';
import { auth, roleCheck } from '../middleware/auth';
import {
  getDepartments,
  createDepartment,
  addDoctorToDepartment,
} from '../controllers/departmentController';

const router = Router();

router.get('/', getDepartments);
router.post('/', auth, roleCheck(['admin']), createDepartment);
router.post('/doctors', auth, roleCheck(['admin']), addDoctorToDepartment);

export default router;
