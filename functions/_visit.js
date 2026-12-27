export async function visit(request,env,sid,p={}){
  const ip=request.headers.get('CF-Connecting-IP')||'',cf=request.cf||{};
  if(await env.DB.prepare('SELECT 1 FROM block WHERE ip=?').bind(ip).first())return false;
  await env.DB.prepare('INSERT INTO visit VALUES(?,?,?,?,?,?,?,?) ON CONFLICT(sid) DO UPDATE SET ip=excluded.ip,city=excluded.city,country=excluded.country,lat=COALESCE(excluded.lat,lat),lng=COALESCE(excluded.lng,lng),acc=COALESCE(excluded.acc,acc),at=excluded.at')
    .bind(sid,ip,cf.city||'',cf.country||'',p.lat??null,p.lng??null,p.acc??null,Date.now()).run();
  return true;
}
