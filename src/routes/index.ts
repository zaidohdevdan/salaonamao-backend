import Router from "express";
import { healthRouter } from "./health.routes";
import { userRouter } from "../modules/users/user.routes";

const router = Router()

router.get('/health', healthRouter);
router.use('/users', userRouter);


export { router };


