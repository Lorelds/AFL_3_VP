import {z, ZodType} from 'zod';

export class OrderValidation {

    static readonly CREATE_CUSTOMER: ZodType = z.object({
        name: z.string().min(1, 'Name is required'),
        phone: z.string().optional(),
    });


    static readonly UPDATE_CUSTOMER: ZodType = z.object({
        name: z.string().optional(),
        phone: z.string().optional(),
    })

    static readonly CREATE_RESTAURANT: ZodType = z.object({
        name: z.string().min(1, 'Restaurant name is required'),
        description: z.string().optional(),
        isOpen: z.boolean().optional(),
    });

    static readonly UPDATE_RESTAURANT: ZodType = z.object({
        name: z.string().optional(),
        description: z.string().optional(),
        isOpen: z.boolean().optional(),
    });

    static readonly CREATE_ORDER: ZodType = z.object({
        customerId: z.number().positive("Customer ID must be valid"),
        restaurantId: z.number().positive('Invalid restaurant ID'),
        itemsAmount: z.number().positive('Items amount must be at least 1')
    });
}