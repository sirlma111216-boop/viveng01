const http=require('http'),fs=require('fs')
http.createServer((req,res)=>{
let file=req.url==='/'?'index.html':req.url.slice(1)
if(!/^(index\.html|style\.css|app\.js|bank\.js|media\/\d+-\d+\.(png|mp3))$/.test(file)||!fs.existsSync(file))return res.writeHead(404).end()
let size=fs.statSync(file).size,range=/^bytes=(\d+)-(\d*)/.exec(req.headers.range||'')
let start=range?+range[1]:0,end=range&&range[2]?Math.min(+range[2],size-1):size-1
if(start>end)return res.writeHead(416).end()
res.setHeader('Content-Type',({mp3:'audio/mpeg',png:'image/png',js:'application/javascript;charset=utf-8',html:'text/html;charset=utf-8',css:'text/css'})[file.split('.').pop()])
res.setHeader('Accept-Ranges','bytes');res.setHeader('Content-Length',end-start+1)
if(range){res.statusCode=206;res.setHeader('Content-Range','bytes '+start+'-'+end+'/'+size)}
fs.createReadStream(file,{start,end}).pipe(res)
}).listen(8321,'127.0.0.1')
