import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
dotenv.config();

import helmet from 'helmet';
import express from 'express';
import cors from 'cors';
import { userRouter } from './src/routes/user.routes.js';
import { authRouter } from './src/routes/auth.routes.js';
import ApiError from './src/utils/ApiError.js';

const app = express();

app.use(helmet());
app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin: "",
    credentials:true 
}));


app.use('/api/users', userRouter);
app.use('/api/auth',authRouter);

app.get('/health',(req,res) => {
    res.status(200).json({
        message: "Server is working fine :-)"
    })
})

app.use((err,req,res,next)=>{
    if( err instanceof ApiError ){
        return res.status(err.statusCode).json(
            {
                message: err.message
            }
        );
    }

    if(err.code === 11000){
        return res.status(409).json({
            message: "Conflicting data"
        });
    }
    if(err.code){

    }
    res.status(500).json({
        message: "Internal server error"
    });
})
export{
    app
};