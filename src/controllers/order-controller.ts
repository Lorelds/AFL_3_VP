import { Request, Response, NextFunction} from 'express';
import { OrderSecvice } from '../services/order-service';

export class OrderController {
    static async create(req : Request, res : Response, next: NextFunction) {
        try {
            const result = await OrderSecvice.create(req.body);
            res.status(200).json({data: result});
        } catch (error) {       
            next(error);
        }   
    }

    static async list(req : Request, res : Response, next: NextFunction) {
    
        try {
        const customerId = req.query.customerId ? parseInt(req.query.customerId as string) : undefined;
        const restaurantId = req.query.restaurantId ? parseInt(req.query.restaurantId as string) : undefined;
        
        const result = await OrderSecvice.list(customerId, restaurantId);
        res.status(200).json({data: result});
        } catch (error) {
            next(error);
        }
    }
}


