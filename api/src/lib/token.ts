import { prisma, User } from "../models";
import jwt, { type JwtPayload } from "jsonwebtoken";
import { config } from "../../config";
import crypto from "node:crypto";
import { NotFoundError, UnauthorizedError } from "./error";
import { Request, Response } from "express";



export interface Token extends JwtPayload {
    token: string;
    expiresInMS: number;
}

export interface AuthPayload extends JwtPayload {
    userId: string;
    role: string;
}
export function GenerateToken(req: Request, res: Response, user: User) {

    const ONE_HOUR_IN_MILLISECONDS = 1 * 60 * 60 * 1000;
    const ONE_WEEK_IN_MILLISECONDS = 7 * 24 * 60 * 60 * 1000;

    const payload = { userId: user.id, role: user.role };
    const token = jwt.sign(payload, config.jwtSecret, { expiresIn: `${ONE_HOUR_IN_MILLISECONDS}ms` })

    const refreshToken = crypto.randomBytes(64).toString("base64");

    res.cookie("token", token, {
        httpOnly: true,
        secure: true,
        sameSite: "strict",
        maxAge: ONE_HOUR_IN_MILLISECONDS,
    });

    return {
        accessToken: {
            token: token,
            expiresInMs: ONE_HOUR_IN_MILLISECONDS
        },
        refreshToken: {
            token: refreshToken,
            expiresInMs: ONE_WEEK_IN_MILLISECONDS
        }
    }

}

// Fonction qui me retourne l'utilisateur actuellement connecté
export async function VerifyToken(token: string) {

    try {
        const decoded = jwt.verify(token, config.jwtSecret) as AuthPayload

        if (!decoded) {
            throw new UnauthorizedError("Invalid or expired token")
        }

        const user = await prisma.user.findFirst({ where: { id: decoded.userId } })

        if (!user) {
            throw new NotFoundError("User not found");
        }
        return user;
    } catch (error) {
        console.error(error);
        throw new UnauthorizedError("Invalid or expired token")
    }
}

