import { Router } from 'express';
import { handleLoginUser, handleGetUsers, authenticateToken, authorizeRoles } from '../controllers/userController.js';

const userRouter = Router();

userRouter.post('/login', handleLoginUser);
userRouter.get('/', authenticateToken, authorizeRoles('admin'), handleGetUsers);

export default userRouter;