import { NextFunction, Request, Response } from "express";
import { UnauthorizedError } from "../lib/error";
import { VerifyToken } from "../lib/token";
import { ReqWithUser } from "../@types/express";

type Roles = "user" | "admin";

export function checkRoleAndSetUser(role: Roles[]) {

    // Fonction fléchée qui va recuperer le token dans le headers de la requête et ajouter un champ userId dans la requête avec l'id de la personne connecté
    return async (req: ReqWithUser, res: Response, next: NextFunction) => {

        const token = req.headers.authorization?.split(" ")[1]; // "Bearer ezjfhufg:lfuhof:iyhzfgazgefhf" je recupere que le token
        if (!token) {
            throw new UnauthorizedError("You need a token valid");
        }
        const user = await VerifyToken(token);

        if (!user) {
            throw new UnauthorizedError("User Not Found");
        }
        // Interdit l'accés à la route suivante si la condtition n'est pas respecté
        if (!role.includes(user.role as Roles)) {
            throw new UnauthorizedError("You are not allowed to access this resource.");
        }

        req.userId = user.id;
        next();
    }


}