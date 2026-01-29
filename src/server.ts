import dotenv from "dotenv";
import express from "express";

import app from "./app"

import connectDB from "./config/db";

dotenv.config();

connectDB();

app.listen(5000, () =>{
    console.log("Server is UP and Running on http://localhost:5000");
})