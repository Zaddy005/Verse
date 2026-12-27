import mongoose from "mongoose";

export const connectDB = async ()=>{
    const {MONGO_URI,PASSWORD} = process.env;
    if(!MONGO_URI) throw new Error("MONGO_URI is not defined");
    const dbUri = PASSWORD ? MONGO_URI.replace("<db_password>",PASSWORD) : MONGO_URI;
    const options = {
        serverSelectionTimeoutMS:5000, // timeout 5sec
        socketTimeoutMS:45000, // close socket after 45s of inactivity Default 0
        maxPoolSize:10 // maintain up to 10 socket connections default 100
    };
    try{
        const conn = await mongoose.connect(dbUri,options);
        console.log("DB connected");
        return conn;
    }catch(e){
        console.log("MongoDB connection failed:",e.message);
        process.exit(1);
    }
}