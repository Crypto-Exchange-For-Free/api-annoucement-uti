import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
} from '@nestjs/common';
import { Response } from 'express';

@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: HttpException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    //custom exception to suit the frontend structure
    const status = exception.getStatus();
    const message = (exception as any)?.error || null;
    const error = exception.message;

    response.status(status).json({
      status,
      error,
      message,
    });
  }
}
