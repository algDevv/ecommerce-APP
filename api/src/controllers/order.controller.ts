import { Request, Response } from "express";


export async function getAllOrder(req: Request, res: Response) {

    
    res.status(200).json({message: "pour recup toutes les commandes d'un produit"})
}

export async function createOrder(req: Request, res: Response) {

    
    res.status(200).json({message: "pour passer une commande"})
}



export async function getOneOrder(req: Request, res: Response) {

    
    res.status(200).json({message: "pour recup une commande"})
}

export async function updateOrder(req: Request, res: Response) {

    
    res.status(200).json({message: "pour modif une commande"})
}

// Pour annuler une commande passée
export async function deleteOrder(req: Request, res: Response) { 

    
    res.status(200).json({message: "pour annuler une commande"})
}
