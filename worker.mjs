// Same-origin proxy. Do not log payloads, credentials, or GPS.
const json=(status,message)=>new Response(JSON.stringify({status,body:{success:false,message}}),{status:200,headers:{"Content-Type":"application/json;charset=UTF-8","Cache-Control":"no-store"}});
export default {async fetch(request,env){
  const url=new URL(request.url);
  if(url.pathname!=='/api/rpc')return env.ASSETS.fetch(request);
  if(request.method!=='POST'||request.headers.get('Origin')!==url.origin||!request.headers.get('Content-Type')?.startsWith('application/json'))return json(403,'Permintaan tidak diizinkan.');
  if(!env.GAS_EXEC_URL||!env.V4_BRIDGE_SECRET||env.V4_BRIDGE_SECRET.length<32)return json(503,'Hubungan backend belum dikonfigurasi.');
  let target;try{target=new URL(env.GAS_EXEC_URL)}catch{return json(503,'Alamat backend tidak valid.')}
  if(target.protocol!=='https:'||target.hostname!=='script.google.com'||!target.pathname.endsWith('/exec'))return json(503,'Alamat backend tidak valid.');
  if(Number(request.headers.get('Content-Length')||0)>23000000)return json(413,'Permintaan terlalu besar.');
  try{
    const raw=await request.text();if(raw.length>23000000)return json(413,'Permintaan terlalu besar.');
    const payload=JSON.parse(raw);
    const started=Date.now();const upstream=await fetch(target.toString(),{method:'POST',redirect:'follow',headers:{'Content-Type':'application/json'},body:JSON.stringify({bridge_key:env.V4_BRIDGE_SECRET,request:payload})});
    if(!upstream.ok)return json(502,'Backend tidak dapat dihubungi.');
    const response=await upstream.json();
    if(typeof response.status!=='number')return json(502,'Balasan backend tidak valid.');
    return new Response(JSON.stringify(response),{headers:{'Content-Type':'application/json;charset=UTF-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Server-Timing':'gas;dur='+Math.max(0,Date.now()-started)}});
  }catch{return json(502,'Koneksi backend gagal. Coba lagi.')}
}};
