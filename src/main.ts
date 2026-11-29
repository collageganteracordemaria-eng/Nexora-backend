import "reflect-metadata";
import { NestFactory } from "@nestjs/core";
import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  Logger,
  ValidationPipe,
} from "@nestjs/common";
import { AppModule } from "./app.module";

const logger = new Logger("Bootstrap");

/**
 * Filtro global de errores.
 * - Respeta tal cual las HttpException de Nest (400, 401, 404, 409...).
 * - Errores de body-parser (JSON mal formado, payload demasiado grande) -> su 4xx real.
 * - MongoDB caído / sin conexión -> 503 con mensaje claro (antes salía un 500 genérico).
 * - Cualquier otra cosa -> 500 JSON, con el stack en el log del servidor.
 */
@Catch()
class ApiExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger("API");

  catch(exception: unknown, host: ArgumentsHost) {
    const http = host.switchToHttp();
    const res = http.getResponse();
    const req = http.getRequest();

    if (exception instanceof HttpException) {
      const status = exception.getStatus();
      const body = exception.getResponse();
      return res
        .status(status)
        .json(typeof body === "string" ? { statusCode: status, message: body } : body);
    }

    const err = exception as any;
    const status = Number(err?.status ?? err?.statusCode);
    if (Number.isInteger(status) && status >= 400 && status < 500) {
      return res.status(status).json({
        statusCode: status,
        message: status === 413 ? "Petición demasiado grande" : "Petición no válida",
      });
    }

    const name = String(err?.name ?? "");
    const message = String(err?.message ?? "");
    const dbDown =
      /MongoNetworkError|MongoServerSelectionError|MongooseServerSelectionError|MongoNotConnectedError|MongoTopologyClosedError/.test(
        name,
      ) || /buffering timed out|ECONNREFUSED|Topology is closed/i.test(message);

    if (dbDown) {
      this.logger.error(`${req.method} ${req.originalUrl} -> MongoDB no disponible: ${message}`);
      return res.status(503).json({
        statusCode: 503,
        error: "Service Unavailable",
        message: "Base de datos no disponible. Inténtalo de nuevo en unos segundos.",
      });
    }

    this.logger.error(`${req.method} ${req.originalUrl} -> ${message}`, err?.stack);
    return res.status(500).json({
      statusCode: 500,
      error: "Internal Server Error",
      message: "Error interno del servidor",
    });
  }
}

function buildCorsOrigin() {
  const isProd = process.env.NODE_ENV === "production";
  const configured = (process.env.FRONTEND_URL || "http://localhost:3000")
    .split(",")
    .map(origin => origin.trim().replace(/\/+$/, ""))
    .filter(Boolean);

  // En desarrollo se aceptan localhost / 127.0.0.1 / IPs de la red local con cualquier puerto
  // (Next cambia de puerto si el 3000 está ocupado, y desde el móvil entras por la IP del PC).
  const devOrigin =
    /^https?:\/\/(localhost|127\.0\.0\.1|\[::1\]|10\.\d+\.\d+\.\d+|192\.168\.\d+\.\d+|172\.(1[6-9]|2\d|3[01])\.\d+\.\d+)(:\d+)?$/i;

  return (
    origin: string | undefined,
    callback: (error: Error | null, allow?: boolean) => void,
  ) => {
    if (!origin) return callback(null, true); // curl, Postman, servidor a servidor
    if (configured.includes(origin)) return callback(null, true);
    if (!isProd && devOrigin.test(origin)) return callback(null, true);
    logger.warn(`CORS bloqueado para el origen ${origin}. Añádelo a FRONTEND_URL en backend/.env`);
    return callback(null, false);
  };
}

function maskMongoUri(uri: string) {
  return uri.replace(/\/\/([^:@/]+):([^@/]+)@/, "//$1:****@");
}

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    rawBody: true, // necesario para validar la firma del webhook de Stripe
    abortOnError: false, // si falla el arranque (p. ej. Mongo apagado) lo gestiona el catch de abajo con un mensaje claro
  });

  app.enableCors({
    origin: buildCorsOrigin(),
    credentials: true,
    methods: ["GET", "HEAD", "POST", "PATCH", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "Accept", "stripe-signature"],
  });

  // Detrás de Vercel/Render/Nginx la IP real llega en X-Forwarded-For (la usan los avisos de acceso y los límites).
  (app.getHttpAdapter().getInstance() as any).set("trust proxy", true);

  (app.getHttpAdapter().getInstance() as any).disable("x-powered-by");
  app.use((_req: any, res: any, next: () => void) => {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("X-Frame-Options", "DENY");
    res.setHeader("Referrer-Policy", "no-referrer");
    res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
    res.setHeader("Strict-Transport-Security", "max-age=15552000; includeSubDomains");
    res.setHeader("Cache-Control", "no-store");
    next();
  });

  app.setGlobalPrefix("api");

  app.useGlobalFilters(new ApiExceptionFilter());

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // descarta campos que no estén en el DTO...
      forbidNonWhitelisted: false, // ...pero sin romper la petición por un campo de más
      transform: true,
      transformOptions: { enableImplicitConversion: true },
    }),
  );

  app.enableShutdownHooks();

  const port = Number(process.env.PORT || 4000);
  await app.listen(port, "0.0.0.0");

  logger.log(`NEXORA API lista en http://localhost:${port}/api`);
  logger.log(`Comprueba: http://localhost:${port}/api/health`);
}

process.on("unhandledRejection", reason => {
  logger.error(`unhandledRejection: ${reason instanceof Error ? reason.stack : String(reason)}`);
});

bootstrap().catch(error => {
  const text = String((error as any)?.message ?? error);
  if (/Mongo|ECONNREFUSED|server selection/i.test(text)) {
    const uri = maskMongoUri(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/nexora_arcadia");
    console.error(
      `\n[NEXORA] No se pudo conectar a MongoDB (${uri}).\n` +
        `  - ¿Está arrancado mongod / el servicio de MongoDB?\n` +
        `  - ¿Es correcta MONGODB_URI en backend/.env? (si usas Atlas, revisa usuario, clave e IP permitida)\n`,
    );
  } else {
    console.error("NEXORA API failed to start:", error);
  }
  process.exit(1);
});
