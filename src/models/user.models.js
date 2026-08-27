import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        "name":{
            type:String,
            required:[true, "name field is required"],
            trim: true
        },
        "email":{
            type:String,
            required:[true, "email field is required"],
            unique: true,
            lowercase: true,
            trim: true,
            match:[/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, 'Invalid email']
        },
        "password":{
            type:String,
            required:[true, "password field is required"],
            select: false
        },
        "role":{
            type:String,
            enum: ['user', 'admin'],
            default: 'user'
        }
    }
);

const User = mongoose.model('User',userSchema);

export default User;
