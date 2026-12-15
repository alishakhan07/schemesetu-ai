import {explain} from "../server/src/explain.js";
export default async function handler(req:any,res:any){if(req.method!=="POST")return res.status(405).end();const o=await explain(req.body?.flag,req.body?.lang);o?res.status(200).json(o):res.status(400).json({error:"invalid input"})}
