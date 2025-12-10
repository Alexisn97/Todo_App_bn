import { ITodo } from "../database/models/todo";

export interface ExtendedRequest extends Request {
    todo?: ITodo;
    todos?: ITodo[];
}