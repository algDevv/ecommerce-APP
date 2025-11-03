import { config } from "./config.ts";
import { app } from "./src/app.ts";
import { logger } from "./src/lib/log.ts";

// Démarrer un serveur HTTP
app.listen(config.port, "0.0.0.0", () => {
  logger.info(`Server started at http://localhost:${config.port}`);
});
