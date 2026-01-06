import { Router } from "express";

const healthRouter = Router();

healthRouter.get('/health', (req, res) => {
    return res.json({ status: 'OK' });
});

export { healthRouter }; 