import express from "express";
import dotenv from "dotenv";
import cors from "cors"
import connectDB from "./config/db.js"
import authroutes from "./routes/authroutes.js"
import expenseroute from "./routes/expenseroutes.js"
import incomeroute from "./routes/incomeroutes.js"
import cookieparser from "cookie-parser"

dotenv.config()
connectDB()

const app=express()
app.use(cors({
    origin: "http://localhost:3000",
    credentials: true,
}))
app.use(express.json())
app.use(cookieparser())
app.use("/api/auth",authroutes)
app.use("/api/expenses",expenseroute)
app.use("/api/income",incomeroute)



const port=process.env.PORT||5000

app.listen(port,()=>{
    console.log(`Server is running on the ${port}`)
})