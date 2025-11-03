import { prisma, User } from "../models";
import jwt, { type JwtPayload } from "jsonwebtoken";
import { config } from "../../config";
import crypto from "node:crypto";
import { UnauthorizedError } from "./error";



export interface Token extends JwtPayload {
    token: string;
    expiresInMS: number;
}

export interface AuthPayload extends JwtPayload {
    userId: number;
    role: string;
}
export function GenerateToken(user: User) {

    const ONE_HOUR_IN_MILLISECONDS = 1 * 60 * 60 * 1000;
    const ONE_WEEK_IN_MILLISECONDS = 7 * 24 * 60 * 60 * 1000;

    const payload = { userId: user.id, role: user.role };
    const token = jwt.sign(payload, config.jwtSecret, { expiresIn: `${ONE_HOUR_IN_MILLISECONDS}ms` })

    const refreshToken = crypto.randomBytes(64).toString("base64");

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

export async function VerifyToken(token: string) {

    try {
        const decoded = jwt.verify(token, config.jwtSecret) as AuthPayload

        const userId = String(decoded.userId);

        const user = await prisma.user.findFirst({ where: { id: userId } })

        return user;
    } catch (error) {
        console.error(error);
        throw new UnauthorizedError("Invalid or expired token")
    }
}

