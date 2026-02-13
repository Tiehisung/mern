import type { Request, Response } from "express";
import { todos } from "../data/todos.ts";
import { randomUUID } from "crypto";

// GET todos
export const getTodos = (_: Request, res: Response) => {
    console.log("GET /api/todos");
    res.json(todos);
};

// CREATE todo
export const createTodo = (req: Request, res: Response) => {
    const { text } = req.body;

    const newTodo = {
        id: randomUUID(),
        text,
        completed: false,
    };

    todos.push(newTodo);
    res.status(201).json(newTodo);
};

// DELETE todo
export const deleteTodo = (req: Request, res: Response) => {
    const { id } = req.params;

    const index = todos.findIndex(t => t.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "Not found" });
    }

    todos.splice(index, 1);
    res.json({ message: "Deleted" });
};
