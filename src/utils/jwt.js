import jwt from 'jsonwebtoken';
import crypto from 'crypto';

const generateAccessToken = (user) => {
    const token = jwt.sign(
        {
            userId: user._id.toString(),
            role: user.role
        },
        process.env.JWT_ACCESS_SECRET,
        {
            expiresIn:"10m"
        }
    );
    return token; 
}

const generateRefreshToken = (user) => {

    const jti = crypto.randomUUID();
    const token = jwt.sign(
        {
            userId: user._id.toString(),
            jti
        },
        process.env.JWT_REFRESH_SECRET,
        {
            expiresIn:"30d"
        }
    )
    
    return {token,jti};
};

export { 
    generateAccessToken,
    generateRefreshToken
 };