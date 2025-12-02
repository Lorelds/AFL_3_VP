import { prismaClient } from "../utils/database-util";
import { OrderValidation } from "../validations/order-validation";
import { Validation } from "../validations/validation";
import { ResponseError } from "../error/response-error";

export class RestaurantService {

    static async create(request:any){
        const data = Validation.validate( OrderValidation.CREATE_RESTAURANT, request);
        return await prismaClient.restaurant.create({data});
    }

    static async list(status?: string){
        let where = {};
        if (status === 'open'){ 
            where = { isOpen: true };
        }
        else if (status === 'closed'){ where = { isOpen: false }; 
        }
        return await prismaClient.restaurant.findMany({where});
    }

    static async update(id:number, request:any){
        const data = Validation.validate( OrderValidation.UPDATE_RESTAURANT, request);
        const count = await prismaClient.restaurant.count({where:{id}});
        if(count === 0){ throw new ResponseError(404, 'Restaurant not found'); }
        return await prismaClient.restaurant.update({
            where:{id},
            data
        });
    }

    static async delete(id:number){
        const count = await prismaClient.restaurant.count({where:{id}});
        if (count === 0){ throw new ResponseError(404, 'Restaurant not found'); }
        return await prismaClient.restaurant.delete({where:{id} });
    }
}