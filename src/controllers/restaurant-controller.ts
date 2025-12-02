import { Request, Response, NextFunction} from 'express';
import { RestaurantService } from '../services/restaurant-service';

export class RestaurantController {

    static async create(req : Request, res : Response, next: NextFunction) {
        try {
            const result = await RestaurantService.create(req.body);
            res.status(200).json({data: result});
        } catch (error) {
            next(error);
        }
    }
    
    static async list(req : Request, res : Response, next: NextFunction) {
        try {
            const status = req.query.status as string | undefined;
            const result = await RestaurantService.list(status);
            res.status(200).json({data: result});
        } catch (error) {
            next(error);
        }
    }
    static async update(req : Request, res : Response, next: NextFunction) {
        try {
            const id = parseInt(req.params.id);
            const result = await RestaurantService.update(id, req.body);
            res.status(200).json({data: result});
        } catch (error) {
            next(error);
        }
    }

    static async delete(req : Request, res : Response, next: NextFunction) {
        try {
            const id = parseInt(req.params.id);
            await RestaurantService.delete(id);
            res.status(200).json({data: "OK"});
        } catch (error) {
            next(error);
        }
    }
}