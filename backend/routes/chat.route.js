import express from 'express'
import {chatController} from '../controllers/chat.controller.js'
import { validateChatRequest } from '../middlewares/chat.middleware.js'

const router = express.Router()

router.post('/',validateChatRequest,chatController)

export default router
