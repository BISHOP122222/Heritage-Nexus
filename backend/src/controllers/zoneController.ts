import { Request, Response } from 'express';
export const getZones = async (req: Request, res: Response) => res.json([]);
export const getZoneById = async (req: Request, res: Response) => res.status(404).json({ message: 'Not found' });
export const createZone = async (req: Request, res: Response) => res.status(403).json({ message: 'Legacy' });
export const updateZone = async (req: Request, res: Response) => res.status(403).json({ message: 'Legacy' });
export const deleteZone = async (req: Request, res: Response) => res.status(403).json({ message: 'Legacy' });
