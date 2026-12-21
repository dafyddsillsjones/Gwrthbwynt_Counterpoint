// Deploy as a Cloudflare Worker. Add YOUTUBE_API_KEY as an encrypted Secret.
const SITE = 'https://dafyddsillsjones.github.io';
const cors = {'Access-Control-Allow-Origin':SITE,'Vary':'Origin','Content-Type':'application/json; charset=utf-8','X-Content-Type-Options':'nosniff'};
const respond=(body,status=200)=>new Response(JSON.stringify(body),{status,headers:cors});
export default {
 async fetch(request,env,ctx){
  const u=new URL(request.url),origin=request.headers.get('Origin');
  if(request.method==='OPTIONS'&&origin===SITE)return new Response(null,{status:204,headers:{...cors,'Access-Control-Allow-Methods':'GET, OPTIONS'}});
  if(request.method!=='GET')return respond({error:'Method not allowed'},405);
  if(u.pathname!=='/'&&u.pathname!=='/recordings')return respond({error:'Not found'},404);
  // A health check does not use YouTube quota or reveal the key.
  if(!u.searchParams.has('q'))return respond({service:'Gwrthbwynt recordings',configured:Boolean(env.YOUTUBE_API_KEY)});
  if(origin!==SITE)return respond({error:'Origin not permitted'},403);
  const q=(u.searchParams.get('q')||'').trim().replace(/\s+/g,' ');
  if(q.length<4||q.length>250||!/full performance$/i.test(q))return respond({error:'Invalid recording query'},400);
  if(!env.YOUTUBE_API_KEY)return respond({error:'Recording service not configured'},503);
  const cacheUrl=new URL(u.origin+'/recordings');cacheUrl.searchParams.set('q',q.toLowerCase());
  const cacheKey=new Request(cacheUrl,{method:'GET'});
  const hit=await caches.default.match(cacheKey);if(hit)return hit;
  const upstream=async(path,params)=>{
   const url=new URL('https://www.googleapis.com/youtube/v3/'+path);
   for(const [k,v] of Object.entries(params))url.searchParams.set(k,v);
   url.searchParams.set('key',env.YOUTUBE_API_KEY);
   const r=await fetch(url);
   if(!r.ok)throw new Error(String(r.status));
   return r.json();
  };
  try{
   const search=await upstream('search',{part:'snippet',type:'video',videoEmbeddable:'true',videoSyndicated:'true',regionCode:'NZ',maxResults:'12',q});
   const found=(search.items||[]).filter(x=>/^[A-Za-z0-9_-]{11}$/.test(x.id?.videoId||''));
   let items=[];
   if(found.length){
    const videos=await upstream('videos',{part:'contentDetails,status',id:found.map(x=>x.id.videoId).join(',')});
    const byId=new Map((videos.items||[]).map(x=>[x.id,x]));
    items=found.filter(x=>byId.has(x.id.videoId)).map(x=>({id:x.id,snippet:{title:x.snippet.title,channelTitle:x.snippet.channelTitle},contentDetails:byId.get(x.id.videoId).contentDetails,status:{embeddable:byId.get(x.id.videoId).status?.embeddable===true}}));
   }
   const result=new Response(JSON.stringify({items}),{headers:{...cors,'Cache-Control':'public, max-age=21600'}});
   ctx.waitUntil(caches.default.put(cacheKey,result.clone()));
   return result;
  }catch(e){return respond({error:'YouTube search unavailable'},e.message==='403'||e.message==='429'?429:502)}
 }
};
