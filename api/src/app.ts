import express from "express";
import { config } from "../config.ts";
import { router } from "./routers/index.ts";
import { globalErrorHandler } from "./middlewares/global-error-handler.ts";
import { checkRoleAndSetUser } from "./middlewares/acces-control-middleware.ts";

// Création de l'app Express
export const app = express();

app.use(express.json());

app.get("/test", checkRoleAndSetUser(["admin"]), (req, res) => {
  res.json({
    message: "Access granted ✅",
    userId: req.userId,
  });
});

app.use('/api/v1', router);

app.use(globalErrorHandler);
