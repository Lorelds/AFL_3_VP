import { prismaClient } from "../utils/database-util";
import { OrderValidation } from "../validations/order-validation";
import { Validation } from "../validations/validation";
import { ResponseError } from "../error/response-error";
import { includes } from "zod";
import { tr } from "zod/v4/locales";


export class OrderSecvice {
    static async create(request:any){
        const validRequest = Validation.validate( OrderValidation.CREATE_ORDER, request);
        
        const processingTime = validRequest.itemsAmount * 10;
        const deliveryTime = 10;
        const totalTime = processingTime + deliveryTime;

        const eta = new Date(new Date().getTime() + totalTime * 60000);

        return await prismaClient.order.create({
            data: {
                customerId: validRequest.customerId,
                restaurantId: validRequest.restaurantId,
                itemsAmount: validRequest.itemsAmount,
                eta: eta    
            }
        });
    }

    static async list(customerId?: number, restaurantId?: number){
        
        let where: any = {};
        if (customerId) where.customerId = customerId;
        if (restaurantId) where.restaurantId = restaurantId;

        return await prismaClient.order.findMany({
        where, 
        include: {
            customer: true,
            restaurant: true
        },
        orderBy: { orderTime: 'desc' }
        });
    }
}