import express from 'express' 
import cors from 'cors'
import helmet from 'helmet'
import cookieParser from 'cookie-parser'
import authUserRoutes from './routes/userAuth.routes.js'
import swaggerui from 'swagger-ui-express'
import swaggerSpec from './config/swagger.config.js'
import Room from  './routes/room.routes.js'
import teamRoutes from './routes/team.routes.js'
import { errorHandler, notFoundHandler } from './middleware/error.middleware.js'




const app = express()
app.use(cookieParser())

app.use(cors(
     
))
app.use(helmet({
  contentSecurityPolicy: false,
}))
app.use(express.json())
app.use(express.urlencoded({extended : true}))
app.use(
  "/api-docs",
  swaggerui.serve,
  swaggerui.setup(swaggerSpec)
);
app.use('/api/auth', authUserRoutes)
app.use('/api/rooms', Room)
app.use('/api/teams', teamRoutes)

app.use(notFoundHandler)
app.use(errorHandler)

export default  app
