import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import chatRouter from './routes/chat.route.js'
import documentRouter from './routes/document.route.js'
import { validateEnvironment } from './config/env.js'

dotenv.config()
validateEnvironment()
const app = express()
const PORT = process.env.PORT || 4000

app.use(express.json())
app.use(cors({
    origin:process.env.FRONTEND_URL || "http://localhost:5173"
}))

app.get('/',(req,res)=>{
    res.send('ContextAI Backend Running')
})

app.use('/chat',chatRouter)
app.use('/documents',documentRouter)

app.use((error, req, res, next) => {
    console.error(error)

    if (res.headersSent) {
        return next(error)
    }

    return res.status(500).json({
        message: error.message || 'Internal server error',
    })
})

app.listen(PORT,()=>{
    console.log(`Server is running at http://localhost:${PORT}`)
})
