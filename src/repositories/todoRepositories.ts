import ToDo from "../database/models/todo";

const createTask = async(data:any)=>{
    return await ToDo.create(data)
};

const getAllTasks = async()=>{
    return await ToDo.find()
};

const updateTask = async(id:string,data:any)=>{
    return await ToDo.findByIdAndUpdate(id, data, { new: true });
};

const getTaskById =async(id:string)=>{
    return await ToDo.findById(id);
};

const deleteTask = async(id:string)=>{
    return await ToDo.findByIdAndDelete(id);
};

export default {
    createTask,
    getAllTasks,
    updateTask,
    getTaskById,
    deleteTask
}