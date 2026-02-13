import { Router } from "express";
import {
    getTodos,
    createTodo,
    deleteTodo
} from "../controllers/todo.controller.ts";

const router = Router();

router.get("/todos", getTodos);
router.post("/todos", createTodo);
router.delete("/todos/:id", deleteTodo);

export default router;
