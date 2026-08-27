import { app } from "./app.js";
import connectDB from './src/config/db.js';
import {redisClient} from "./src/config/redis.js";
const PORT = process.env.PORT || 3000;

const connectRedis = async() => {
    try {
        await redisClient.connect();
        console.log("Redis Connected");
    } catch (error) {
        console.log('Error in connecting redis : ',error);
        throw error;
    }
}
const startServer = async () => {
    try {
        await connectDB();
        await connectRedis();
        app.listen(PORT,()=>{
            console.log(`Server is running on ${PORT}`);
        })
    } catch (error) {
        console.log("Server startup failed : ",error);
    }

};

startServer();
