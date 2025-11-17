import { Router } from "express";
import * as contactController from "../controllers/contact.controller";

export const router = Router();

// Route POST pour le formulaire de contact
router.post("/contact", contactController.sendContact);
