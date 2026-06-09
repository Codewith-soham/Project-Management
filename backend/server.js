import dotenv from 'dotenv';
import { app } from './src/app.js';
import connectDB from './src/db/connect.js';
dotenv.config({
    path: "./.env"   //will lookup env file
});
const PORT = process.env.PORT || 8000;

connectDB()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
            
        })
    })
    .catch((error => {
            console.error("Failed to connect to database", error)
    }))
