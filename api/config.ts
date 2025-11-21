export const config = {
  port: parseInt(process.env.PORT || "3000"),
  allowedOrigin: getSafe(process.env.ALLOWED_ORIGIN || '*', "ALLOWED_ORIGIN"),
  jwtSecret: getSafe(process.env.JWT_SECRET || 'secret', "JWT_SECRET"),

  logsService: {
    host: getSafe(process.env.LOGS_SERVICE_HOST || "logs-services", "LOGS_SERVICE_HOST"),
    port: parseInt(process.env.LOGS_SERVICE_PORT || "3001"),
  },

  // filesService: {
  //   host: getSafe(process.env.FILES_SERVICE_HOST || "http://localhost", "FILES_SERVICE_HOST"),
  //   port: parseInt(process.env.FILES_SERVICE_PORT || "3002"),
  // },
};

function getSafe(variable: unknown, variableName: string) {
  if (typeof variable !== "string") {
    throw new Error(`Missing environment variable: ${variableName}`);
  }
  return variable;
}

