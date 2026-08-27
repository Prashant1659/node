import jwt from 'jsonwebtoken';
import { findUserById } from '../services/user.service.js';

const authenticate = ( req, res, next ) => {
    try {
        const authToken = req.headers.authorization;
        if(!authToken){
            return res.status(401).json({
                message: "No auth header found"
            });
        }
    
        const token = authToken.split(" ")[1];
    
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        console.log(decoded);
    
    
        req.user = decoded;
    
        next();
    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }

}

const adminOnly = (req,res,next) => {

    try {
        if(req.user === undefined){
            return res.status(401).json({
                message: "Please login"
            });
        }
        
        if( req.user.role !== 'admin'){
            return res.status(403).json(
                {
                    message: "Forbidden"
                }
            )
        }
        next();
    } catch (error) {
        next(error);
    }
}

export {
    authenticate,
    adminOnly
};