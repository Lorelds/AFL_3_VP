import {Request, Response, NextFunction} from 'express';
import { CustomerService } from '../services/customer-service';


export class CustomerController {
    
    static async create(req : Request, res : Response, next: NextFunction) {    
        try {
            const result = await CustomerService.create(req.body);
            res.status(200).json({data: result});
        } catch (error) {
            next(error);
        }
    }

    static async list(req : Request, res : Response, next: NextFunction) {
        try {
            const result = await CustomerService.list();
            res.status(200).json({data: result});
        } catch (error) {
            next(error);
        }
    }

    static async update (req : Request, res : Response, next: NextFunction) {
        try {
            const result = parseInt(req.params.id);
            res.status(200).json({data: result});
        } catch (error) {
            next(error);
        }
    }

    static async delete (req : Request, res : Response, next: NextFunction) {
        try {
            const result = parseInt(req.params.id);
            await CustomerService.delete(result);
            res.status(200).json({data: "OK"});
        } catch (error) {
            next(error);
        }
    }
}

