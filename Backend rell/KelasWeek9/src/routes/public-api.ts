import express from "express";
import { AuthController } from "../controllers/auth-controller";

export const publicRouter = express.Router(); // Router untuk route public (register, login)

publicRouter.post('/api/users/register', AuthController.register); // Register Route
publicRouter.post('/api/users/login', AuthController.login); // Login Route