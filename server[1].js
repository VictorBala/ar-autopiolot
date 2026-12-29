
import express from 'express';
import cors from 'cors';
const app=express();
app.use(cors());
app.use(express.json());
const KEY=process.env.VAPI_PRIVATE_KEY;
const ASSISTANT=process.env.VAPI_ASSISTANT_ID;
const PHONE_ID=process.env.VAPI_PHONE_NUMBER_ID;
app.get('/health',(req,res)=>res.json({ok:true,assistant:!!ASSISTANT,phone:!!PHONE_ID,key:!!KEY}));
app.post('/api/call',async(req,res)=>{
  try{
    const {customerNumber,variableValues,assistantId,phoneNumberId}=req.body||{};
    if(!customerNumber) return res.status(400).json({error:'customerNumber required e.g. +91...'});
    const r=await fetch('https://api.vapi.ai/call',{method:'POST',headers:{Authorization:`Bearer ${KEY}`,'Content-Type':'application/json'},body:JSON.stringify({assistantId:assistantId||ASSISTANT,phoneNumberId:phoneNumberId||PHONE_ID,customer:{number:customerNumber},assistantOverrides:{variableValues:variableValues||{}}})});
    const data=await r.json(); res.status(r.status).json(data);
  }catch(e){res.status(500).json({error:e.message})}
});
app.get('/api/call/:id',async(req,res)=>{
  try{const r=await fetch(`https://api.vapi.ai/call/${req.params.id}`,{headers:{Authorization:`Bearer ${KEY}`}});const d=await r.json();res.status(r.status).json(d);}catch(e){res.status(500).json({error:e.message})}
});
app.listen(process.env.PORT||3000,()=>console.log('AR backend running'));
