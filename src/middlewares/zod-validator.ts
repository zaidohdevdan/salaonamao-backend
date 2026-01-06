import type { Request, Response, NextFunction } from 'express';
import { ZodError, ZodType } from 'zod';

type ZodSchemaByPart = {
    body?: ZodType<any>;
    query?: ZodType<any>;
    params?: ZodType<any>;
};

export function validateRequest(schemas: ZodSchemaByPart) {
    return (req: Request, res: Response, next: NextFunction) => {
        try {
            if (schemas.body) {
                req.body = schemas.body.parse(req.body);
            }
            if (schemas.query) {
                req.query = schemas.query.parse(req.query);
            }
            if (schemas.params) {
                req.params = schemas.params.parse(req.params);
            }
            next();
        } catch (error) {
            if (error instanceof ZodError) {
                return res.status(400).json({
                    message: 'Validation error',
                    issues: error.issues,
                });
            }
            return res.status(500).json({
                message: 'Internal server error',
            });
        }
    };
}