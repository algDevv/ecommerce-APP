import winston from "winston";
// import { config } from "../../config.ts";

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

    // On le laisse en vue de la mise en place du micro service plus tart
    // new winston.transports.Http({
    //   // On précise l'hote et le port de notre micro service de logs
    //   host: config.logsService.host,
    //   port: config.logsService.port,
    //   // Le chemin de notre API pour créer un log
    //   path: '/api/logs',
    //   // Le niveau de log à envoyer (http et plus grave)
    //   level: 'http',
    // })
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
