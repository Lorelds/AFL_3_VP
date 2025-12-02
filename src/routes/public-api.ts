import express from "express";
import { CustomerController } from "../controllers/customer-controller";
import { RestaurantController } from "../controllers/restaurant-controller";
import { OrderController } from "../controllers/order-controller";

export const publicRouter = express.Router();


publicRouter.post('/customers', CustomerController.create);
publicRouter.get('/customers', CustomerController.list);
publicRouter.put('/customers/:id', CustomerController.update);
publicRouter.delete('/customers/:id', CustomerController.delete);


publicRouter.post('/restaurants', RestaurantController.create);
publicRouter.get('/restaurants', RestaurantController.list);
publicRouter.put('/restaurants/:id', RestaurantController.update);
publicRouter.delete('/restaurants/:id', RestaurantController.delete);


publicRouter.post('/orders', OrderController.create);
publicRouter.get('/orders', OrderController.list);