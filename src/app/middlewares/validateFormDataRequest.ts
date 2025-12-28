import { NextFunction, Request, Response } from 'express';
import { ZodType } from 'zod';

const validateFormDataRequest =
  (schema: ZodType) =>
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    // console.log('file', req.file);
    try {
      req.body = JSON.parse(req.body.data);

      await schema.parseAsync({
        body: req.body,
        file: req?.file,
        query: req.query,
        params: req.params,
        cookies: req.cookies,
      });
      return next();
    } catch (error) {
      next(error);
    }
  };

export default validateFormDataRequest;
