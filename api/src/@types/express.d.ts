import type { Request } from "express";

export interface ReqWithUser extends Request {
  userId?: string; 
}

declare global {
  namespace Express {
    interface Request {
      userId?: string;
    }
  }
}