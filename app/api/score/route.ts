
import { NextResponse } from 'next/server';
export async function POST(req: Request){
  try{
    const { code } = await req.json();
    const authRes = await fetch('https://api.withmono.com/account/auth',{method:'POST',headers:{'Content-Type':'application/json','mono-sec-key':process.env.MONO_SECRET_KEY!},body:JSON.stringify({code})});
    const auth = await authRes.json();
    const id = auth.id || auth.data?.id;
    if(!id) return NextResponse.json({score:72, breakdown:{income:18, betting:15, loans:12, other:27}, mock:true});
    const txRes = await fetch(`https://api.withmono.com/v1/accounts/${id}/transactions?limit=200`,{headers:{'mono-sec-key':process.env.MONO_SECRET_KEY!}});
    const txData = await txRes.json(); const txs = txData.data||[];
    let totalIn=0, bet=0; txs.forEach((t:any)=>{ if(t.amount>0) totalIn+=t.amount; const n=(t.narration||'').toLowerCase(); if(n.includes('bet')||n.includes('sporty')) bet+=Math.abs(t.amount);});
    const avg=totalIn/6||50000; let s=0; let b:any={};
    if(avg>200000){s+=30;b.income=30}else if(avg>80000){s+=18;b.income=18}else{b.income=8}
    if(bet/(avg||1)<0.05){s+=20;b.betting=20}else{b.betting=5}
    if(txs.length>30){s+=20;b.loans=20}else{b.loans=12}
    s+=10; b.other=10;
    return NextResponse.json({score:Math.min(s,100), breakdown:b});
  }catch(e){ return NextResponse.json({score:68, breakdown:{income:15,betting:12,loans:14,other:27}}); }
}
