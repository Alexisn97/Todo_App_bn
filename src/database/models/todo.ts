import mongoose, {Document,Schema} from "mongoose";

export interface ITodo extends Document {
    title: string;
    description: string;
    completed: boolean;
}

const todoSchema = new mongoose.Schema({
    title: {
        type: String, 
        required: true
    },
    description: {
        type: String,
        required: true
    },
    completed: {
        type: Boolean,  
        default: false,
        required: true
    },
}, { timestamps: true });

const ToDo = mongoose.model<ITodo>('ToDo', todoSchema);
export default ToDo;