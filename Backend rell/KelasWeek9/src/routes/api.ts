import express from "express";
import { authMiddleware } from "../middlewares/auth-middleware";
import { AuthController } from "../controllers/auth-controller";
import { FinanceController } from "../controllers/finance-controller";
import { TodoController } from "../controllers/todo-controller";
import { AlarmController } from "../controllers/alarm-controller";

export const apiRouter = express.Router();

apiRouter.use(authMiddleware); // Untuk cek authentication sebelum masuk ke route berikutnya

// Auth Logout
apiRouter.delete('/api/users/logout', AuthController.logout); // Logout Route

// Finance Routes
apiRouter.post('/api/finance', FinanceController.create);
apiRouter.get('/api/finance', FinanceController.list);

// Todo Routes
apiRouter.post('/api/todos', TodoController.create);
apiRouter.get('/api/todos', TodoController.list);
apiRouter.patch('/api/todos/:id/toggle', TodoController.toggle);
apiRouter.delete('/api/todos/:id', TodoController.remove);

// Alarm Routes
apiRouter.post('/api/alarms', AlarmController.create); // Create Alarm
apiRouter.get('/api/alarms', AlarmController.list); // List Alarms
apiRouter.patch('/api/alarms/:id/toggle', AlarmController.toggle); // Body: { isActive: boolean } , Status aktif/non-aktif alarm
apiRouter.delete('/api/alarms/:id', AlarmController.remove); // Delete Alarm