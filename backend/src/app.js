import express from "express";
import cors from "cors"
import cookieParser from "cookie-parser";
import morgan from "morgan"

const app = express()

app.use(cors
    (
        {
          origin: process.env.CORS_ORIGIN || "http://localhost:8000",
          credentials: true  
        }
    )
)

app.use(express.json({limit: "10mb"})) //parses incoming json data from req.body - supports larger payloads and profiles images etc
app.use(express.urlencoded({extended: true, limit: "10mb"})) //parses data from html forms
app.use(express.static("public")) //use ti serve static files like images and pdf from public folder
app.use(cookieParser()) //parses cookies sent by the client required to read jwt refresh token
app.use(morgan("dev")) //logger used to tell info (logs every incoming request)

import healthCheckRouter from "./routes/healthCheck.route.js"
import { healthCheck } from "./controllers/healthCheck.controller.js";

app.use("/api/v1/healthCheck" , healthCheckRouter)


export { app }