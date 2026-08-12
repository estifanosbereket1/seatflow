import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  ConflictException,
  InternalServerErrorException,
} from '@nestjs/common';
import { Prisma } from '../../generated/prisma';

@Catch(Prisma.PrismaClientKnownRequestError)
export class PrismaExceptionFilter implements ExceptionFilter {
  catch(exception: Prisma.PrismaClientKnownRequestError, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();

    switch (exception.code) {
      case 'P2002': {
        const target = exception.meta?.target;
        response.status(409).json({
          statusCode: 409,
          error: 'Conflict',
          message: `A record with this ${target ?? 'value'} already exists`,
        });
        return;
      }
      case 'P2025': {
        response.status(404).json({
          statusCode: 404,
          error: 'Not Found',
          message: 'Record not found',
        });
        return;
      }
      default: {
        response.status(500).json({
          statusCode: 500,
          error: 'Internal Server Error',
          message: 'An unexpected database error occurred',
        });
        return;
      }
    }
  }
}
