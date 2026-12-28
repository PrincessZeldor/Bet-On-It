const fs=require('node:fs'),path=require('node:path');
const read=name=>fs.readFileSync(path.join(__dirname,name+'.js'),'utf8');
const code=['categories','adult','challenges','home','engine'].map(read).join('\n');
new Function(code);
fs.writeFileSync(path.join(__dirname,'..','app.js'),code);
