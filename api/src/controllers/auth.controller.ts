import { Request,Response } from "express";


export function Login(req : Request, res: Response){
    res.json({message:"Login controller"});
}
export function Register(req : Request, res: Response){
    res.json({message:"Register controller"});
}
