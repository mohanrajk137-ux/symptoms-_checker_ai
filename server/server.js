/**
 * MediScan AI v4.0 — server.js
 * Developer: Mohanraj K | mohanrajk137@gmail.com
 */
const express=require('express'),cors=require('cors'),path=require('path'),nodemailer=require('nodemailer');
const {analyzeSymptoms,getAllSymptoms,chatAnalyze}=require('./symptomEngine');
const app=express(),PORT=process.env.PORT||3000;
app.use(cors());app.use(express.json());
app.use(express.static(path.join(__dirname,'../client')));

const mailer=nodemailer.createTransport({service:'gmail',auth:{user:process.env.EMAIL_USER||'mohanrajk137@gmail.com',pass:process.env.EMAIL_PASS||'YOUR_APP_PASSWORD'}});

app.get('/',(req,res)=>res.sendFile(path.join(__dirname,'../client/index.html')));

app.get('/symptoms',(req,res)=>res.json({symptoms:getAllSymptoms()}));

app.post('/predict',(req,res)=>{
  const{symptoms}=req.body;
  if(!symptoms||!Array.isArray(symptoms)||!symptoms.length) return res.status(400).json({error:'Please provide at least one symptom.'});
  const clean=symptoms.map(s=>s.toLowerCase().trim()).filter(Boolean);
  if(!clean.length) return res.status(400).json({error:'Symptoms cannot be empty.'});
  const results=analyzeSymptoms(clean);
  setTimeout(()=>res.json({disclaimer:'⚠ NOT a medical diagnosis. Always consult a licensed doctor.',inputSymptoms:clean,results}),600);
});

app.post('/chat',(req,res)=>{
  const{message}=req.body;
  if(!message?.trim()) return res.status(400).json({error:'Message is empty.'});
  const msg=message.trim();
  if(/^(hi|hello|hey|good\s)/i.test(msg)) return res.json({reply:"👋 Hello! I'm your AI health assistant.\n\nTell me your symptoms in plain language — like:\n*\"I have fever, headache and body aches for 3 days\"*\n\n⚠ For educational use only — always consult a real doctor!",results:[]});
  if(/help|what can you/i.test(msg)) return res.json({reply:"🤖 I can:\n• Identify possible conditions from symptoms\n• Show prevention tips per condition\n• Suggest when to see a doctor\n\nJust describe how you feel! Example:\n*\"I have a severe headache, nausea and light sensitivity\"*",results:[]});
  if(/thank/i.test(msg)) return res.json({reply:"You're welcome! 😊 Remember to consult a real doctor for diagnosis. Stay healthy! 💊",results:[]});
  const{extractedSymptoms,results}=chatAnalyze(msg);
  if(!extractedSymptoms.length) return res.json({reply:"I couldn't identify specific symptoms. Could you describe what you're feeling more specifically?\n\nExamples:\n• *\"I have fever and cough\"*\n• *\"I feel fatigue and dizziness\"*\n• *\"I have joint pain and rash\"*",results:[]});
  let reply=`Based on your symptoms: **${extractedSymptoms.join(', ')}**\n\n`;
  if(!results.length){reply+="No matching conditions found. Try adding more specific symptoms."}
  else{
    reply+=`Top possible conditions:\n\n`;
    results.slice(0,3).forEach((r,i)=>{
      reply+=`**${i+1}. ${r.disease}** (${r.confidence}% match)\n${r.description}\n💊 *${r.advice}*\n\n`;
    });
    reply+=`⚠ Educational suggestions only. Please consult a licensed doctor.`;
  }
  res.json({reply,results,extractedSymptoms});
});

app.post('/feedback',async(req,res)=>{
  const{name,email,rating,message}=req.body;
  if(!name||!message) return res.status(400).json({error:'Name and message required.'});
  const stars='⭐'.repeat(Math.min(parseInt(rating)||5,5));
  try{
    await mailer.sendMail({
      from:process.env.EMAIL_USER||'mohanrajk137@gmail.com',
      to:'mohanrajk137@gmail.com',
      replyTo:email||'noreply@mediscanai.com',
      subject:`${stars} MediScan AI Feedback — from ${name}`,
      html:`<div style="font-family:Arial;max-width:600px;margin:0 auto;background:#f0fff8;padding:24px;border-radius:12px"><div style="background:#00040e;padding:20px;border-radius:10px;margin-bottom:18px;text-align:center;border:1px solid #00ffe730"><h1 style="color:#00ffe7;margin:0;font-size:1.2rem">🩺 MediScan AI — Feedback</h1><p style="color:#2a6a4a;margin:6px 0 0;font-size:.8rem">Developer: Mohanraj K</p></div><div style="background:white;padding:18px;border-radius:8px;margin-bottom:12px"><p><strong>👤 Name:</strong> ${name}</p><p><strong>📧 Email:</strong> ${email||'Not provided'}</p><p><strong>⭐ Rating:</strong> ${stars} (${rating||5}/5)</p></div><div style="background:white;padding:18px;border-radius:8px"><h3 style="margin:0 0 10px">💬 Message</h3><p style="color:#555;line-height:1.7">${message}</p></div><p style="text-align:center;font-size:.78rem;color:#888;margin-top:12px">Received: ${new Date().toLocaleString('en-IN',{timeZone:'Asia/Kolkata'})} IST</p></div>`
    });
  }catch(e){console.error('Email error:',e.message);}
  res.json({success:true});
});

app.use((req,res)=>res.status(404).json({error:'Route not found'}));

app.listen(PORT,()=>{
  console.log(`\n╔══════════════════════════════════════════╗`);
  console.log(`║  🩺 MediScan AI v4.0 — ONLINE            ║`);
  console.log(`║  http://localhost:${PORT}                  ║`);
  console.log(`║  Developer: Mohanraj K                   ║`);
  console.log(`║  mohanrajk137@gmail.com                  ║`);
  console.log(`╚══════════════════════════════════════════╝\n`);
});
module.exports=app;
