const ok=s=>/^[0-9a-f-]{36}$/.test(s||'');
import {visit} from '../_visit.js';
export async function onRequestGet({request,env}){
  const q=new URL(request.url).searchParams,sid=q.get('sid');
  if(!ok(sid))return new Response('bad',{status:400});
  const {results}=await env.DB.prepare("SELECT id,text FROM msg WHERE sid=? AND who='admin' AND id>? ORDER BY id").bind(sid,+q.get('after')||0).all();
  return Response.json(results,{headers:{'Cache-Control':'no-store'}});
}
export async function onRequestPost({request,env}){
  const b=await request.json().catch(()=>({})),text=String(b.text||'').trim().slice(0,1000);
  if(!ok(b.sid)||!text)return new Response('bad',{status:400});
  const n=await env.DB.prepare("SELECT COUNT(*) total,SUM(sid=?) mine FROM msg WHERE who='user' AND at>?").bind(b.sid,Date.now()-60000).first();
  if(n.mine>=10||n.total>=100)return new Response('slow',{status:429});
  if(!await visit(request,env,b.sid))return new Response('blocked',{status:403});
  await env.DB.prepare("INSERT INTO msg(sid,who,text,at) VALUES(?,'user',?,?)").bind(b.sid,text,Date.now()).run();
  return Response.json({ok:true});
}
