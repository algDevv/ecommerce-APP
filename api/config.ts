// config.ts

function getSafe(variable: unknown, variableName: string, fallback?: string) {
  if (typeof variable !== "string") {
    if (fallback !== undefined) return fallback;
    throw new Error(`Missing environment variable: ${variableName}`);
  }
  return variable;
}

export const config = {
  port: parseInt(process.env.PORT || "3000", 10),

  // Si ALLOWED_ORIGIN n'est pas défini, "*" sera utilisé
  allowedOrigin: getSafe(process.env.ALLOWED_ORIGIN, "ALLOWED_ORIGIN", "*"),

  // Si JWT_SECRET n'est pas défini, "secret" sera utilisé
  jwtSecret: getSafe(process.env.JWT_SECRET, "JWT_SECRET", "secret"),

  logsService: {
    host: getSafe(process.env.LOGS_SERVICE_HOST, "LOGS_SERVICE_HOST", "logs-service"),
    port: parseInt(process.env.LOGS_SERVICE_PORT || "3001", 10),
  },

  // Exemple pour un futur service fichiers (décommenter si nécessaire)
  // filesService: {
  //   host: getSafe(process.env.FILES_SERVICE_HOST, "FILES_SERVICE_HOST", "http://localhost"),
  //   port: parseInt(process.env.FILES_SERVICE_PORT || "3002", 10),
  // },
};
