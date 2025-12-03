import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import "dotenv/config"
import Db_connection from "./config/Mongodb.js";
import authRouter from "./routes/auth_routes.js";
import userRouter from "./routes/user_routes.js";
import courseRouter from "./routes/course_routes.js";
import adminRouter from "./routes/admin_routes.js";

const app = express();

const port = 4000;

Db_connection();

const allowedOrigins = ["http://localhost:5175","http://localhost:5173"]

app.use(express.json());
app.use(cookieParser());
app.use(cors({origin: allowedOrigins ,credentials : true}));
app.use("/uploads", express.static("uploads"));

app.listen(port, ()=>{
    console.log(`Server is running in the ${port}`);
});


app.use("/api",authRouter);
app.use("/api",userRouter);
app.use("/api",courseRouter);
app.use("/api",adminRouter);

app.get("/",(req,res)=>{
    res.json("Welcome........")
})