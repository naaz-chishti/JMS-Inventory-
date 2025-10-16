import express  from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config({path:[ 
    './.env',
    './.env.dev',
    './.env.test',
    './.env.staging',
    './.env.production',
  ]});

// At the top of the file
// import path from 'path';
// import { fileURLToPath } from 'url';

// // Get the current directory in ES Modules
// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// // Set global root directory
// global.rootDir = __dirname;

const app = express(); 
app.use(cors({
    origin:process.env.CORS_ORIGIN??"*",
    credentials:true
}));
app.use(express.json({limit:"16kb"}));
app.use(express.urlencoded({extended:true,limit:"16kb"}));
app.use(cookieParser());

// Router part:


export default app;