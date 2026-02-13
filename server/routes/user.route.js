import express from 'express'
import { getCurrentUser } from '../controller/user.controller.js'
import isAuth from '../middleware/isAuth.middleware.js'

const userRouter = express.Router()

userRouter.get('/currentUser',isAuth ,getCurrentUser)



export default userRouter