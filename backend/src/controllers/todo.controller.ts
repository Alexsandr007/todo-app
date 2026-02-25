import { Request, Response } from 'express';
import { prisma } from '../../prisma/prisma';       
import { TodoInput } from '../types';

export const getTodos = async (req: Request, res: Response) => {
  try {
    const userId = req.user!.id;
    const todos = await prisma.todo.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
    res.json(todos);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const createTodo = async (req: Request, res: Response) => {
  try {
    const userId = req.user!.id;
    const { title, completed = false }: TodoInput = req.body;

    const todo = await prisma.todo.create({
      data: {
        title,
        completed,
        userId,
      },
    });
    res.status(201).json(todo);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const updateTodo = async (req: Request, res: Response) => {
  try {
    const userId = req.user!.id;
    const todoId = parseInt(req.params.id as string);
    const { title, completed }: TodoInput = req.body;

    const existingTodo = await prisma.todo.findFirst({
      where: { id: todoId, userId },
    });
    if (!existingTodo) {
      return res.status(404).json({ message: 'Todo not found' });
    }

    const updatedTodo = await prisma.todo.update({
      where: { id: todoId },
      data: { title, completed },
    });
    res.json(updatedTodo);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const deleteTodo = async (req: Request, res: Response) => {
  try {
    const userId = req.user!.id;
    const todoId = parseInt(req.params.id as string);

    const existingTodo = await prisma.todo.findFirst({
      where: { id: todoId, userId },
    });
    if (!existingTodo) {
      return res.status(404).json({ message: 'Todo not found' });
    }

    await prisma.todo.delete({ where: { id: todoId } });
    res.json({ message: 'Todo deleted' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
};