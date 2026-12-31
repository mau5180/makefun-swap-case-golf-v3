// Entry program.

const fs = require('fs');
function readInput(){for(const p of ['/input/input.txt','/input/data.txt','/input/test.txt','input.txt','data.txt']){if(fs.existsSync(p))return fs.readFileSync(p,'utf8');}if(fs.existsSync('/input')){for(const n of fs.readdirSync('/input').sort()){const p='/input/'+n;if(fs.statSync(p).isFile())return fs.readFileSync(p,'utf8');}}try{return fs.readFileSync(0,'utf8');}catch(e){return '';}}
function writeOutput(t){for(const d of ['/output','.']){try{fs.mkdirSync(d,{recursive:true});for(const n of ['output.txt','entry.txt'])fs.writeFileSync(d+'/'+n,t);}catch(e){}}process.stdout.write(t);}

function solve(text){const lines=text.split(/\r?\n/);if(lines.length&&lines[lines.length-1]==='')lines.pop();const out=lines.map(l=>[...l].map(c=>/[a-zA-Z]/.test(c)?String.fromCharCode(c.charCodeAt(0)^32):c).join(''));return out.length?out.join('\n')+'\n':'';}writeOutput(solve(readInput()));
