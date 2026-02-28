import { Request, Response } from 'express';
export const getItems = async (req: Request, res: Response) => res.json([]);
export const getItemById = async (req: Request, res: Response) => res.status(404).json({ message: 'Not found' });
export const createItem = async (req: Request, res: Response) => res.status(403).json({ message: 'Legacy' });
export const updateItem = async (req: Request, res: Response) => res.status(403).json({ message: 'Legacy' });
export const deleteItem = async (req: Request, res: Response) => res.status(403).json({ message: 'Legacy' });
