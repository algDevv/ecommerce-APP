import { config } from "./config.ts";
import { app } from "./src/app.ts";

// Démarrer un serveur HTTP
app.listen(config.port, () => {
  console.info(`Server started at http://localhost:${config.port}`);
});
