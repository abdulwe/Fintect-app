import { Router } from "express";
import prisma from "../config/prisma";



const userRouter = Router();
userRouter.post("/users/sign-up", async (req, res)=>{
    try {
        const { name, email } = req.body;
        const user = await prisma.user.create({
            data: {
                name,
                email
            }
        })
        res.status(201).json(user);
    } catch (error) {
        res.status(500).json({ error: "Failed to create user" });
    }
})
export default userRouter;
