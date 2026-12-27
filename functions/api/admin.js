export async function onRequest({request,env}){
  if(!env.ADMIN_KEY||request.headers.get('Authorization')!=='Bearer '+encodeURIComponent(env.ADMIN_KEY))return new Response('no',{status:401});
  const sid=new URL(request.url).searchParams.get('sid'),db=env.DB,m=request.method;
  const all=async s=>Response.json((await db.prepare(s).all()).results,{headers:{'Cache-Control':'no-store'}});
  if(new URL(request.url).searchParams.has('v')){await db.prepare('DELETE FROM visit WHERE at<?').bind(Date.now()-30*864e5).run();return all('SELECT v.*,b.ip IS NOT NULL blocked FROM visit v LEFT JOIN block b ON b.ip=v.ip ORDER BY at DESC LIMIT 200');}
  if(m==='POST'){const b=await request.json();
    if(b.block){await db.prepare(b.on?'INSERT OR IGNORE INTO block VALUES(?)':'DELETE FROM block WHERE ip=?').bind(b.block).run();return Response.json({ok:true});}
    const t=String(b.text||'').trim().slice(0,1000);
    if(t&&b.sid)await db.prepare("INSERT INTO msg(sid,who,text,at) VALUES(?,'admin',?,?)").bind(b.sid,t,Date.now()).run();
    return Response.json({ok:true});}
  if(m==='DELETE'){await db.prepare('DELETE FROM msg WHERE sid=?').bind(sid).run();return Response.json({ok:true});}
  if(!sid)await db.prepare('DELETE FROM msg WHERE at<?').bind(Date.now()-90*864e5).run();
  const r=sid?await db.prepare('SELECT who,text,at FROM msg WHERE sid=? ORDER BY id').bind(sid).all()
    :await db.prepare('SELECT sid,text,who,at FROM msg WHERE id IN(SELECT MAX(id) FROM msg GROUP BY sid) ORDER BY id DESC LIMIT 100').all();
  return Response.json(r.results,{headers:{'Cache-Control':'no-store'}});
}
