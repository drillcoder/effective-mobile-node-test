import { Router } from "express";
import { userController } from "../controllers/user.controller";
import { adminOnlyMiddleware } from "../middlewares/admin.middleware";
import { authMiddleware } from "../middlewares/auth.middleware";

const userRouter = Router();

userRouter.use(authMiddleware);
userRouter.get("/:id", userController.getById);
userRouter.get("/", adminOnlyMiddleware, userController.getAll);
userRouter.patch("/:id/block", userController.blockById);

export { userRouter };
