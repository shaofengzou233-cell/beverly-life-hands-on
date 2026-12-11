const fs=require('fs'),path=require('path');const root=__dirname;
let html=fs.readFileSync(path.join(root,'index.source.html'),'utf8');
html=html.replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+fs.readFileSync(path.join(root,'style.css'),'utf8')+'</style>');
for(const name of ['engine.js','app.js'])html=html.replace('<script src="'+name+'"></script>',()=>'<script>'+fs.readFileSync(path.join(root,name),'utf8').replace(/<\/script/gi,'<\\/script')+'</script>');
for(const name of ['apartment','mansion']){const asset='assets/'+name+'-preview.jpg';html=html.replace(asset,()=> 'data:image/jpeg;base64,'+fs.readFileSync(path.join(root,asset)).toString('base64'));}
fs.writeFileSync(path.join(root,'index.html'),html);console.log('Built '+Buffer.byteLength(html)+' bytes');
