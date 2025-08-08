import {
  ForbiddenException,
  Injectable,
  NestMiddleware,
  UnauthorizedException,
} from '@nestjs/common';
import config from 'config';
import unless, { RequestHandler } from 'express-unless';
import jwt from 'jsonwebtoken';

@Injectable()
export class AuthMiddleware implements NestMiddleware {
  private readonly sessionVerifier = function (
    options?: jwt.VerifyOptions & {
      complete: true;
    },
  ) {
    const barongJwtPublicKey = Buffer.from(
      config.get<string>('barong.jwt_public_key').trim(),
      'base64',
    ).toString('utf-8');
    if (!barongJwtPublicKey) {
      throw new Error('Barong JWT Public key should be set');
    }

    const verificationOptions: jwt.VerifyOptions & {
      complete: true;
    } = { algorithms: ['RS256'], issuer: 'barong', ...options };

    const middleware: RequestHandler = function (req, res, next) {
      let authHeader: string;

      try {
        authHeader = req.headers.authorization.split('Bearer ')[1];
      } catch (error) {
        throw new UnauthorizedException(
          'Signature verification raised: Authorization header is missing or malformed',
        );
      }

      try {
        (req as any).session = jwt.verify(
          authHeader,
          barongJwtPublicKey,
          verificationOptions,
        );
      } catch (error) {
        throw new ForbiddenException(`Signature verification raised: ${error}`);
      }

      next();
    };

    middleware.unless = unless;
    return middleware;
  };

  use = this.sessionVerifier();
}
