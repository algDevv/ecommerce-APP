import winston from "winston";
import TransportStream from 'winston-transport';
import { config } from "../../config.ts";


interface HttpTransportOptions extends TransportStream.TransportStreamOptions {
  url: string;
}

class HttpTransport extends TransportStream {
  private url: string;

  constructor(opts: HttpTransportOptions) {
    super(opts);
    this.url = opts.url;
  }

  log(info: any, callback: () => void) {
    setImmediate(() => this.emit('logged', info));

    // Envoi via fetch
    fetch(this.url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        level: info.level,
        message: info.message,
        meta: info.meta || {},
        service: info.service || 'greenroots-api',
        timestamp: new Date().toISOString(),
      }),
    }).catch(err => {
      console.error('Erreur en envoyant le log au service:', err.message);
    });

    callback();
  }
}

export const logger = winston.createLogger({
  level: 'http',
  defaultMeta: {
    service: 'greenroots-api',
    pid: process.pid,
    environment: process.env.NODE_ENV || 'development'
  },

  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    winston.format.json(),
    winston.format.printf(({ timestamp, level, message, ...meta }) => {
      return JSON.stringify({
        timestamp,
        level,
        message,
        ...meta,
      });
    })
  ),
  // transports définis où les logs sont envoyés
  transports: [
    // Logs d'erreur dans un fichier séparé
    new winston.transports.File({
      filename: 'var/error.log',
      level: 'error',
      maxsize: 5242880, // 5MB
      maxFiles: 10,
      tailable: true,
    }),
    // Tous les logs dans un fichier combiné
    new winston.transports.File({
      filename: 'var/combined.log',
      maxsize: 5242880, // 5MB
      maxFiles: 10,
      tailable: true,
    }),

    new HttpTransport({
      url:`http://${config.logsService.host}:${config.logsService.port}/api/logs`,
      level: 'http'
    })
  ],
});

// Ajouter la console en développement
if (process.env.NODE_ENV !== 'production') {
  logger.add(
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.simple(),
        winston.format.printf(({ timestamp, level, message, stack, ...meta }) => {
          const metaString = Object.keys(meta).length ? JSON.stringify(meta, null, 2) : '';
          const stackString = stack ? `\n${stack}` : '';
          return `${timestamp} [${level}]: ${message}${stackString}${metaString ? `\n${metaString}` : ''}`;
        })
      ),
    })
  );
}
