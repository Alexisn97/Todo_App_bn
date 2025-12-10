import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import morgan from 'morgan';
import connect from './database/config/config';
import indexRoute from './routes/index';


const app = express();

dotenv.config();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

app.use('/api', indexRoute);
const PORT: number = Number (process.env.PORT) || 3000;

const startServer = async () => {
    try {
        await connect();
        app.listen(PORT, ()=>{
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (error) {
        console.error('Error starting server:', error)
        process.exit(1);        
    }
}

startServer();