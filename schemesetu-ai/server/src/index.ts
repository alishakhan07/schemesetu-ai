import express from "express";import {explain} from "./explain";
const app=express();app.use(express.json({limit:"2kb"}));
app.post("/api/explain",async(req,res)=>{const o=await explain(req.body?.flag,req.body?.lang);o?res.json(o):res.status(400).json({error:"invalid input"})});
app.listen(process.env.PORT||3001);
