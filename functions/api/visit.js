import {visit} from '../_visit.js';
export async function onRequestPost({request,env}){
  const b=await request.json().catch(()=>({}));
  if(!/^[0-9a-f-]{36}$/.test(b.sid||'')||!isFinite(b.lat)||!isFinite(b.lng))return new Response('bad',{status:400});
  return new Response(null,{status:await visit(request,env,b.sid,{lat:+b.lat,lng:+b.lng,acc:+b.acc||0})?204:403});
}
