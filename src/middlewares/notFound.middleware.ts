import { Request, Response, NextFunction } from 'express';

export const notFound = (_req: Request, res: Response) => {
    res.status(404).json({ message: 'Route not found' });
};
