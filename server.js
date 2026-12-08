const http = require('http');
const fs = require('fs');
const path = require('path');
const WebSocket = require('ws');
const PORT = process.env.PORT || 3000;
const PUBLIC = path.join(__dirname, 'public');
const rooms = new Map();
const server = http.createServer((req,res)=>{
  const pathname = new URL(req.url, `http://${req.headers.host}`).pathname;
  const file = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
  const full = path.resolve(PUBLIC,file);
  if (!full.startsWith(PUBLIC + path.sep) && full !== path.join(PUBLIC,'index.html')) {res.writeHead(403);return res.end('Forbidden');}
  fs.readFile(full,(err,data)=>{if(err){res.writeHead(404);return res.end('Not found');}res.writeHead(200,{'Content-Type':full.endsWith('.html')?'text/html; charset=utf-8':'application/octet-stream','Cache-Control':'no-store'});res.end(data);});
});
const wss = new WebSocket.Server({server, maxPayload: 32*1024});
function send(ws,obj){if(ws.readyState===WebSocket.OPEN)ws.send(JSON.stringify(obj));}
wss.on('connection',ws=>{
  ws.room=null;ws.id=Math.random().toString(36).slice(2,10);
  ws.on('message',raw=>{
    let m;try{m=JSON.parse(raw.toString())}catch{return}
    if(m.type==='create'||m.type==='join'){
      const code=String(m.room||'').toUpperCase();if(!/^[A-Z0-9]{4,6}$/.test(code))return send(ws,{type:'error',message:'Código inválido.'});
      let room=rooms.get(code);
      if(m.type==='create'){
        if(room&&room.size>0)return send(ws,{type:'error',message:'Ese código ya está ocupado. Crea otra sala.'});
        room=new Set();rooms.set(code,room);
      } else if(!room)return send(ws,{type:'error',message:'No existe esa sala. Pide al anfitrión que cree una.'});
      if(room.size>=2)return send(ws,{type:'error',message:'La sala ya tiene dos jugadores.'});
      ws.room=code;room.add(ws);send(ws,{type:'welcome',id:ws.id,room:code});
      if(room.size===2)for(const peer of room)send(peer,{type:'peer-joined'});
      return;
    }
    if(m.type==='state'&&ws.room&&m.room===ws.room){
      const room=rooms.get(ws.room);if(!room)return;
      for(const peer of room)if(peer!==ws)send(peer,{type:'state',id:ws.id,state:m.state});
    }
  });
  ws.on('close',()=>{if(!ws.room)return;const room=rooms.get(ws.room);if(room){room.delete(ws);for(const peer of room)send(peer,{type:'peer-left'});if(!room.size)rooms.delete(ws.room);}});
});
server.listen(PORT,'0.0.0.0',()=>console.log(`Zona de Combate online en puerto ${PORT}`));
