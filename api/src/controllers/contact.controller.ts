import { Request, Response, NextFunction } from "express";
import { sendContactEmail } from "../services/emailService";
import { BadRequestError } from "../lib/error" ; 

interface ContactRequestBody {
  name: string;
  email: string;
  subject?: string;
  message: string;
}

export const sendContact = async (
  req: Request<{}, {}, ContactRequestBody>,
  res: Response,
  next: NextFunction // passe l'erreur au middleware
) => {
  try {
    const { name, email, subject, message } = req.body;

    // Validation : vérifier que les champs requis sont présents
    if (!name || !email || !message) {
      throw new BadRequestError(
        "Les champs nom, email et message sont obligatoires"
      );
    }

    // Validation de l'email avec une regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      throw new BadRequestError("L'adresse email n'est pas valide");
    }

    // Validation de la longueur du message
    if (message.length < 10) {
      throw new BadRequestError(
        "Le message doit contenir au moins 10 caractères"
      );
    }

    // Envoi de l'email via le service
    await sendContactEmail({ name, email, subject, message });

    // Réponse de succès
    return res.status(200).json({
      success: true,
      message: "Votre message a été envoyé avec succès !",
    });
  } catch (error) {
    // Si c'est déjà une HttpClientError, on la passe directement
    // Sinon on la passe au middleware de gestion d'erreurs
    next(error);
  }
};
