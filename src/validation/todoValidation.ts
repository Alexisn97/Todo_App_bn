import ToDo from "../database/models/todo";
import Joi from "joi";

export const todoSchema = Joi.object({
    title: Joi.string().required(),
    description: Joi.string().required(),
    completed: Joi.boolean()
})

export const updateTaskSchema = Joi.object({
    title: Joi.string(),
    description: Joi.string(),
    completed: Joi.boolean()
})