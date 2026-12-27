// Chép app sang www/ và tải thư viện về để chạy không cần mạng
const fs=require('fs');
(async()=>{fs.mkdirSync('www/lib',{recursive:true});let s=fs.readFileSync('app/index.html','utf8'),n=0;
for(const [tag,url] of [...s.matchAll(/<script src="(https:[^"]+)"/g)]){
  const r=await fetch(url);if(!r.ok)throw new Error('Không tải được '+url);
  const f='lib/'+(n++)+'.js';fs.writeFileSync('www/'+f,Buffer.from(await r.arrayBuffer()));
  s=s.replace(tag,()=>'<script src="'+f+'"');}
fs.writeFileSync('www/index.html',s);})();
