import { Router } from 'express';
import { auth, roleCheck } from '../middleware/auth';
import {
  getDepartments,
  createDepartment,
} from '../controllers/departmentController';

const router = Router();

router.get('/', getDepartments);
router.post('/', auth, roleCheck(['admin']), createDepartment);

export default router;
