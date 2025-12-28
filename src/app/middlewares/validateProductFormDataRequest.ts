import { NextFunction, Request, Response } from 'express';
import { ZodType } from 'zod';

const validateProductFormDataRequest =
  (schema: ZodType) =>
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    req.body = JSON.parse(req.body.data);
    // console.log('body', req.body);
    // console.log('file', req.file);
    try {
      await schema.parseAsync({
        body: req.body,
        files: req?.files,
        query: req.query,
        params: req.params,
        cookies: req.cookies,
      });
      return next();
    } catch (error) {
      next(error);
    }
  };

export default validateProductFormDataRequest;
