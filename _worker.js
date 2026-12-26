export default {
 async fetch(req,env){
  const url=new URL(req.url)
  const cors={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Methods':'GET, HEAD, OPTIONS','Access-Control-Allow-Headers':'Range, Content-Type','Access-Control-Expose-Headers':'Content-Length, Content-Range','Cross-Origin-Resource-Policy':'cross-origin'}
  if(req.method==='OPTIONS')return new Response(null,{headers:cors})
  if(url.pathname==='/listenup-2026.zip'){
   const headers={...cors,'Content-Type':'application/zip','Content-Disposition':'attachment; filename="ListenUp-2026.zip"','Cache-Control':'public, max-age=3600'}
   if(req.method==='HEAD')return new Response(null,{headers})
   const parts=await Promise.all([0,1,2].map(i=>env.ASSETS.fetch(new URL('/pack'+i+'.bin',url).href)))
   if(parts.some(p=>!p.ok))return new Response('Archive unavailable',{status:503})
   const {readable,writable}=new FixedLengthStream(51377929)
   ;(async()=>{for(let i=0;i<3;i++)await parts[i].body.pipeTo(writable,{preventClose:i<2})})().catch(e=>writable.abort(e))
   return new Response(readable,{headers})
  }
  if(url.pathname.startsWith('/pack'))return new Response(null,{status:404})
  const res=await env.ASSETS.fetch(req)
  if(url.pathname==='/Guil-English.pdf' && res.ok){
   const pdf=new Response(res.body,res)
   pdf.headers.set('Content-Type','application/pdf')
   pdf.headers.set('Content-Disposition',`attachment; filename="Guil-English.pdf"; filename*=UTF-8''${encodeURIComponent('구일고등학교-영어과-연수교안.pdf')}`)
   return pdf
  }
  if(!url.pathname.startsWith('/data/'))return res
  let result=new Response(res.body,res)
  for(const [k,v] of Object.entries(cors))result.headers.set(k,v)
  return result
 }
}
