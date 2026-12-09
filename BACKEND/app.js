import express from 'express';
import dotenv from "dotenv";
dotenv.config({path : "./.env"});
import connectDB from './src/config/mongo.js';
import route from './src/Router/router.js';
import cors from "cors";
const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use("/create",route);

app.use("/" , route )

 app.listen(3000 , ()=>{console.log(`server is running...`)});
 connectDB();