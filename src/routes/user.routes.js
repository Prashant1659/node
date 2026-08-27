import express from 'express';
import { getAllUsers, getUserById, updateUser, deleteUser } from '../controllers/user.controller.js';
import { adminOnly, authenticate } from '../middleware/auth.middleware.js';
import { validateSchema } from '../middleware/validation.middleware.js';
import { paginationSchema } from '../validators/pagination.validator.js';
const router = express.Router();


router.get('/', validateSchema(paginationSchema), getAllUsers);

router.get('/:id', getUserById);

router.patch('/:id', updateUser);

router.delete('/:id', authenticate, adminOnly, deleteUser);


export {
    router as userRouter
}