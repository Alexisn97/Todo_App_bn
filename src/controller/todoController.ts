import { stat } from "fs";
import todoRepositories from "../repositories/todoRepositories";
import { Request, Response } from "express";
import { get } from "http";

const createTask = async(req:any, res:Response):Promise<any> =>{
    try {
        const task= await todoRepositories.createTask(req.body)
        return res.status(201).json({
            status: 201,
            message: "Task created Successfully",
            data: {task}
        })
    } catch (error:any) {
        res.status(500).json({
            status:500,
            message: error.message
        })
        
    }
};

const getAllTasks = async(req:any, res:Response):Promise<any>=>{
    try {
        const tasks = await todoRepositories.getAllTasks()
        return res.status(200).json({
            status:200,
            message:"Tasks retrieved successfully",
            data:{tasks}
        })
    } catch (error:any) {
        return res.status(500).json({
            status:500,
            message: error.message
        })
        
    }
};

const updateTask = async(req:any, res:Response):Promise<any>=>{
    try {
        const {id} = req.params;
        const updatedTask = await todoRepositories.updateTask(id, req.body);
        return res.status(200).json({
            status:200,
            message:"Task updated successfully",
            data:{updatedTask}
        })
    } catch (error: any) {
        res.status(500).json({
            status:500,
            message: error.message
        })
        
    }
};

const getTaskById = async(req:any, res:Response):Promise<any>=>{
    try {
        const {id} = req.params;
        const task =await todoRepositories.getTaskById(id);
        console.log(task);
        return res.status(200).json({
            status:200,
            message:"Task retrieved successfully",
            data:{task}
        })
    } catch (error: any) {
        res.status(500).json({
            status:500,
            message: error.message
        })
        
    }
};

const deleteTask = async(req:any, res:Response):Promise<any>=>{
    try {
        const {id} = req.params;
        const deletedTask = await todoRepositories.deleteTask(id);
        return res.status(200).json({
            status:200,
            message:"Task deleted successfully",
            data:{deletedTask}
        })
    } catch (error: any) {
        res.status(500).json({
            status:500,
            message: error.message
        })
        
    }
}

export default {
    createTask,
    getAllTasks,
    updateTask,
    getTaskById,
    deleteTask
}