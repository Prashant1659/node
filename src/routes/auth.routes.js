import express from 'express';
import { registerUser, loginUser, refreshAccessToken, logoutUser } from '../controllers/auth.controller.js';
const router = express.Router();
import rateLimit from 'express-rate-limit';

const loginLimiter = rateLimit(
    {
        windowMs: 60*1000,
        max: 5
    }
);

router.post('/register', registerUser);

router.post('/login', loginLimiter, loginUser);

router.post('/refresh', refreshAccessToken);

router.post('/logout',logoutUser)

export {
    router as authRouter
}