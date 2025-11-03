import type { Request } from "express";

interface ReqWithUser extends Request {
    userId: string;
}