import { Router } from 'express';
import { handleLoginUser, handleGetUsers, authenticateToken, authorizeRoles, handleCreateUser, handleDeleteUser  } from '../controllers/userController.js';

const userRouter = Router();

userRouter.post('/login', handleLoginUser);
userRouter.get('/', authenticateToken, authorizeRoles('admin'), handleGetUsers);
userRouter.post('/', authenticateToken, authorizeRoles('admin'), handleCreateUser);
userRouter.delete('/:id', authenticateToken, authorizeRoles('admin'), handleDeleteUser);
export default userRouter;