import todoController from "../controller/todoController";
import express from "express";
import { todoSchema,updateTaskSchema } from "../validation/todoValidation";
import bodyValidation from "../middlewares/bodyvalidation";

const todoRoute = express.Router();

todoRoute.post("/create-task", bodyValidation(todoSchema), todoController.createTask);
todoRoute.get("/get-tasks", todoController.getAllTasks);
todoRoute.put("/update-task/:id", bodyValidation(updateTaskSchema), todoController.updateTask);
todoRoute.get("/get-task/:id", todoController.getTaskById);
todoRoute.delete("/delete-task/:id", todoController.deleteTask);


export default todoRoute;