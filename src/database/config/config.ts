import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const uri = process.env.MONGO_URI ||'';

export const connect = async ():Promise<void> =>{
    try {
        if (!uri) {
            throw new Error('Database URI not defined');
        }
        await mongoose.connect(uri);
        console.log('Database connected successfully');
    } catch (error) {
        console.error('Database connection error:', error);
        process.exit(1);
        
    }

}


export default connect;