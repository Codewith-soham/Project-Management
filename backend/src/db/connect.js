import mongoose from "mongoose";

const connectDB = async() => {
    try{
        const connectioninstance = await mongoose.connect(
            process.env.MONGO_URL
        )
        console.log("Database connected successfully");
    }catch(error){
        console.error("Database connection failed", error);
        process.exit(1) //program exited because of error or failure
    }

}

export default connectDB 