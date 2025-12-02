import { prismaClient } from "../utils/database-util";
import { OrderValidation } from "../validations/order-validation";
import { Validation } from "../validations/validation";
import { ResponseError } from "../error/response-error";

export class CustomerService {

    static async create(request:any){
        const data = Validation.validate( OrderValidation.CREATE_CUSTOMER, request);
        return await prismaClient.customer.create({data});
    }

    static async list(){
        return await prismaClient.customer.findMany();
    }

    static async update(id:number, request:any){
        const data = Validation.validate( OrderValidation.UPDATE_CUSTOMER, request);

        const count = await prismaClient.customer.count({where:{id}});
        if(count === 0){ throw new ResponseError(404, 'Customer not found'); }

        return await prismaClient.customer.update({
            where:{id},
            data
        });
    }

    static async delete(id:number){
        const count = await prismaClient.customer.count({where:{id}});
        if (count === 0){ throw new ResponseError(404, 'Customer not found'); }

        return await prismaClient.customer.delete({where:{id}
        })
    }


}