#!/usr/bin/env node
const fs=require('fs');
const arg=process.argv[2];
const sample="email,name,company\nada@example.com,Ada,Acme\nada@example.com,Ada Lovelace,Acme\nbob@example.com,Bob,Beta\n";
const text=arg==='--sample'?sample:fs.readFileSync(arg,'utf8');
const lines=text.trim().split(/\r?\n/);const head=lines[0].split(',').map(s=>s.trim().toLowerCase());
const ei=head.findIndex(h=>h.includes('email'));
if(ei<0){console.error('No email column found');process.exit(1);}
const seen=new Map();let dup=0,conflict=0;
for(const line of lines.slice(1)){if(!line.trim())continue;const cells=line.split(',');const email=(cells[ei]||'').trim().toLowerCase();if(!email)continue;
if(seen.has(email)){dup++;if(seen.get(email)!==line.trim())conflict++;}else seen.set(email,line.trim());}
console.log('Rows: '+(lines.length-1)+'  Unique emails: '+seen.size+'  Duplicates: '+dup+'  Conflicting rows: '+conflict);
console.log('Full check (typos, disposable, catch-all): https://email.newkwlab.com/csv-import-preflight/');
