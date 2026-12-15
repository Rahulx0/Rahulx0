import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import subsetFont from 'subset-font';
import { siGithub, siInstagram, siKubernetes, siDocker, siTerraform, siJenkins, siAnsible, siPrometheus, siGrafana, siGit, siLinux, siJavascript, siPython, siGithubactions, siGnubash } from 'simple-icons';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const profile = resolve(root, 'profile');
const config = JSON.parse(await readFile(resolve(profile, 'config.json'), 'utf8'));
let data = null;
try { data = JSON.parse(await readFile(resolve(profile, 'data/github.json'), 'utf8')); } catch {}
const cardsDir = resolve(profile, 'cards');
await mkdir(cardsDir, { recursive: true });
const light = { bg:'#FBF3EC', border:'#EAD3CC', text:'#1E0B0C', muted:'#7A5E5A', shades:['#F1E2DD','#F7C6BF','#F08A80','#E1141A','#9A0B10'] };
const dark = { bg:'#140A0B', border:'#2E1A1C', text:'#FBF3EC', muted:'#A98F8B', shades:['#24100F','#5A0D12','#9A1218','#E1141A','#FF5A5E'] };
const iconMap = { AWS:null, Kubernetes:siKubernetes, Docker:siDocker, Terraform:siTerraform, Jenkins:siJenkins, 'GitHub Actions':siGithubactions, Ansible:siAnsible, Git:siGit, Linux:siLinux, Prometheus:siPrometheus, Grafana:siGrafana, Bash:siGnubash, JavaScript:siJavascript, Python:siPython, GitOps:siGithub, 'CI/CD':siGithubactions, instagram:siInstagram, github:siGithub, linkedin:null };
const escape = (s='') => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&apos;');
const sample = !data;
const sampleContribution = !data?.calendar?.length;
const sampleLangData = !data?.languages?.length;
const sampleStats = { commits:1284, pullRequests:37, issues:24, stars:86, repos:18 };
const metrics = { commits:data?.commits ?? sampleStats.commits, pullRequests:data?.pullRequests ?? sampleStats.pullRequests, issues:data?.issues ?? sampleStats.issues, stars:data?.stars ?? sampleStats.stars, repos:data?.repos ?? sampleStats.repos };
const sampleLangs = [{name:'HCL',color:'#844FBA',size:42},{name:'JavaScript',color:'#F1E05A',size:24},{name:'Shell',color:'#89E051',size:18},{name:'Python',color:'#3572A5',size:10},{name:'Other',color:'#888888',size:6}];
const langs = (data?.languages?.length ? data.languages : sampleLangs).slice(0,5);
const totalLang = langs.reduce((n,l)=>n+l.size,0) || 1;
const calendar = data?.calendar?.length ? data.calendar.slice(-371) : Array.from({length:364},(_,i)=>({date:new Date(Date.now()-((363-i)*86400000)).toISOString().slice(0,10),contributionCount:(i*7+i%5*3)%9,weekday:new Date(Date.now()-((363-i)*86400000)).getDay()}));
const streaks = (days) => { let best=0,run=0,start=0,bestStart=0,current=0; for(let i=0;i<days.length;i++){ if(days[i].contributionCount>0){if(!run)start=i;run++;if(run>best){best=run;bestStart=start;}}else run=0;} for(let i=days.length-1;i>=0 && days[i].contributionCount>0;i--)current++; return {best,bestStart,current}; };
const streak = streaks(calendar);
const totalContrib = data?.totalContributions ?? (sample ? 1284 : 0);
const fmtDate = (d) => new Date(`${d}T00:00:00Z`).toLocaleDateString('en',{month:'short',day:'numeric',timeZone:'UTC'});
const samplesvg = (title, body, w, h, theme) => {
 const c=theme, label=sample?`<text x="${w-22}" y="34" text-anchor="end" fill="${c.muted}" font-size="13">SAMPLE DATA</text>`:'';
 return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img"><title>${escape(title)}</title><style>@font-face{font-family:JB;src:url(data:font/woff2;base64,${theme.font}) format('woff2')}text{font-family:JB,'JetBrains Mono',monospace}.tile{transform-box:fill-box;transform-origin:center;animation:pop 12s ease-in-out infinite}.sweep{animation:sweep 12s linear infinite}@keyframes pop{0%,70%,77%{opacity:1;transform:scale(1)}78%{opacity:0;transform:scale(.65)}100%{opacity:1;transform:scale(1)}}@keyframes sweep{0%,82%{transform:translateX(-500px);opacity:0}84%{opacity:.5}100%{transform:translateX(1400px);opacity:0}}@media(prefers-reduced-motion:reduce){*,.tile,.sweep{animation:none!important;opacity:1!important;transform:none!important}}.t{fill:${c.text}}.m{fill:${c.muted}}</style><rect width="${w}" height="${h}" rx="16" fill="${c.bg}" stroke="${c.border}" stroke-width="2"/>${label}${body}</svg>`;
};
const cdata={...light,font:''}, ddata={...dark,font:''};
const pixelLetters={A:['01110','10001','10001','11111','10001','10001','10001'],B:['11110','10001','10001','11110','10001','10001','11110'],C:['01111','10000','10000','10000','10000','10000','01111'],D:['11110','10001','10001','10001','10001','10001','11110'],E:['11111','10000','10000','11110','10000','10000','11111'],F:['11111','10000','10000','11110','10000','10000','10000'],G:['01111','10000','10000','10111','10001','10001','01111'],H:['10001','10001','10001','11111','10001','10001','10001'],I:['11111','00100','00100','00100','00100','00100','11111'],J:['00111','00010','00010','00010','10010','10010','01100'],K:['10001','10010','10100','11000','10100','10010','10001'],L:['10000','10000','10000','10000','10000','10000','11111'],M:['10001','11011','10101','10101','10001','10001','10001'],N:['10001','11001','10101','10011','10001','10001','10001'],O:['01110','10001','10001','10001','10001','10001','01110'],P:['11110','10001','10001','11110','10000','10000','10000'],Q:['01110','10001','10001','10001','10101','10010','01101'],R:['11110','10001','10001','11110','10100','10010','10001'],S:['01111','10000','10000','01110','00001','00001','11110'],T:['11111','00100','00100','00100','00100','00100','00100'],U:['10001','10001','10001','10001','10001','10001','01110'],V:['10001','10001','10001','10001','10001','01010','00100'],W:['10001','10001','10001','10101','10101','10101','01010'],X:['10001','10001','01010','00100','01010','10001','10001'],Y:['10001','10001','01010','00100','00100','00100','00100'],Z:['11111','00001','00010','00100','01000','10000','11111'], ' ':['00000','00000','00000','00000','00000','00000','00000']};
const hash = s => [...s].reduce((h,ch)=>(h*31+ch.charCodeAt(0))>>>0,7).toString(16).slice(-7).padStart(7,'0');
const svgIcon = (key,x,y,size,color) => { const icon=iconMap[key]; if(icon) return `<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${color}"><path d="${icon.path}"/></svg>`; return `<g transform="translate(${x} ${y})" fill="none" stroke="${color}" stroke-width="1.8"><circle cx="12" cy="12" r="8"/><path d="M7 12h10M12 7v10"/></g>`; };
const files=[];
async function save(id,title,w,h,body){
 const lightSvg=samplesvg(title,body(w,h,light),w,h,cdata), darkSvg=samplesvg(title,body(w,h,dark),w,h,ddata);
 await Promise.all([writeFile(resolve(cardsDir,`${id}-light.svg`),lightSvg),writeFile(resolve(cardsDir,`${id}-dark.svg`),darkSvg)]);
 files.push({id,title,w,h});
}
// Generate a minimal JetBrains Mono subset for each card's exact visible copy.
const fontPath=resolve(root,'node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff2');
let sourceFont; try { sourceFont=await readFile(fontPath); } catch { sourceFont=await readFile(resolve(root,'node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff2')); }
const allCopy=JSON.stringify(config)+JSON.stringify(metrics)+JSON.stringify(langs)+JSON.stringify(calendar)+ 'ABOUT STACK PROJECTS LINKS git log HEAD main commits pull requests issues stars repos total contributions current streak longest streak git push origin main Everything up-to-date today this week last month 2024 SAMPLE DATA';
const subset=await subsetFont(sourceFont,[...new Set(allCopy)].join(''),{targetFormat:'woff2'});
const fontB64=subset.toString('base64'); cdata.font=fontB64; ddata.font=fontB64;
// Rebind font payload for card SVGs created after font subsetting.

await save('header',`${config.name} · ${config.role}`,1280,420,(w,h,c)=>{
 let face='';
 try { /* pixels extracted once below; embedded in cached array */ } catch {}
 let name=''; const chars=[...config.name.toUpperCase()].slice(0,8); const unit=20,gap=5,start=565;
 chars.forEach((ch,ci)=>{(pixelLetters[ch]||pixelLetters[' ']).forEach((row,ri)=>[...row].forEach((bit,bi)=>{const x=start+ci*125+bi*unit,y=92+ri*unit;if(bit==='1') name+=`<rect class="tile" style="animation-delay:${(ci*7+ri*5+bi)%40*30}ms" x="${x}" y="${y}" width="16" height="16" rx="3" fill="${c.shades[3]}"/>`; else if(((ci*3+ri*7+bi*11)%4)===0)name+=`<rect x="${x}" y="${y}" width="16" height="16" rx="3" fill="${c.shades[0]}"/>`;}));});
 return `<text x="560" y="54" class="m" font-size="15">GITHUB PROFILE · ${escape(config.username)}</text>${name}<rect class="sweep" x="560" y="82" width="44" height="170" fill="${c.bg}" opacity="0.3"/><text x="565" y="285" class="t" font-size="19">${escape(config.role)}</text><text x="565" y="326" class="m" font-size="17">${escape(config.location)}</text><text x="565" y="377" class="m" font-size="14">BUILDING THE AUTOMATION LAYER</text><g id="face-grid"/>`;
});
// Replace empty portrait placeholder with quantized avatar pixels, preserving a 40x40 rounded-square face mosaic.
const avatarPath=resolve(profile,config.avatar.replace(/^\.\//,''));
let avatarPixels=[];
try { const {data:raw,info}=await sharp(avatarPath).resize(40,40,{fit:'cover',position:'attention'}).removeAlpha().raw().toBuffer({resolveWithObject:true}); for(let i=0;i<raw.length;i+=info.channels)avatarPixels.push([raw[i],raw[i+1],raw[i+2]]); } catch { avatarPixels=Array.from({length:1600},()=>[30,11,12]); }
// Modify the generated header files with pixel squares; luminance maps to seven accent/background values.
for(const mode of ['light','dark']){
 const path=resolve(cardsDir,`header-${mode}.svg`); let svg=await readFile(path,'utf8'); const c=mode==='light'?light:dark;
 let grid='<rect x="48" y="28" width="426" height="364" rx="15" fill="'+c.bg+'" stroke="'+c.border+'" stroke-width="2"/>';
 for(let y=0;y<40;y++)for(let x=0;x<40;x++){const [r,g,b]=avatarPixels[y*40+x];const lum=(r*0.26+g*0.6+b*0.14);const index=lum>205?0:lum>155?1:lum>100?2:lum>55?3:4;grid+=`<rect class="tile" style="animation-delay:${((x*13+y*7)%80)*20}ms" x="${62+x*9.7}" y="${42+y*8.25}" width="7.8" height="6.5" rx="1.8" fill="${c.shades[index]}"/>`;}
 svg=svg.replace('<g id="face-grid"/>',grid); await writeFile(path,svg);
}
await save('about','About · commit log',1280,330,(w,h,c)=>{
 let lines=''; config.about.forEach((entry,i)=>{const y=92+i*52;lines+=`<rect class="tile" style="animation-delay:${i*110}ms" x="90" y="${y-14}" width="10" height="10" rx="3" fill="${c.shades[3]}"/><text x="122" y="${y-3}" class="m" font-size="14">${hash(entry.message)}</text><text x="232" y="${y-3}" class="t" font-size="17">${escape(entry.message)}${i===0?'  (HEAD -&gt; main)':''}</text><text x="1090" y="${y-3}" class="m" font-size="14">${escape(entry.date)}</text>`;});
 return `<text x="34" y="48" class="t" font-size="21">$ git log --graph --oneline</text><path d="M95 82V${96+config.about.length*52}" stroke="${c.shades[2]}" stroke-width="2" stroke-dasharray="240" stroke-dashoffset="0"/><text x="65" y="288" class="m" font-size="13">${sample?'SAMPLE ENTRIES · EDIT profile/config.json':'PROFILE TIMELINE · EDIT profile/config.json'}</text>${lines}`;
});
await save('stack','Technology stack',1280,254,(w,h,c)=>{
 const tiles=config.stack.slice(0,16); let out='<text x="32" y="42" class="t" font-size="21">Toolbox</text>';
 tiles.forEach((name,i)=>{const col=i%8,row=Math.floor(i/8),x=34+col*151,y=65+row*84;out+=`<g class="tile" style="animation-delay:${i*55}ms"><rect x="${x}" y="${y}" width="137" height="70" rx="8" fill="${c.bg}" stroke="${c.border}"/><rect x="${x+9}" y="${y+10}" width="27" height="27" rx="5" fill="${c.shades[0]}"/>${svgIcon(name,x+15,y+16,15,c.shades[3])}<text x="${x+9}" y="${y+55}" class="t" font-size="12">${escape(name)}</text></g>`;});return out;
});
await save('stats','GitHub statistics',630,350,(w,h,c)=>{
 const entries=[['COMMITS',metrics.commits],['PULL REQUESTS',metrics.pullRequests],['ISSUES',metrics.issues],['STARS',metrics.stars],['REPOSITORIES',metrics.repos]],max=Math.max(...entries.map(x=>x[1]),1); let out='<text x="24" y="42" class="t" font-size="19">GitHub stats</text>';
 entries.forEach(([label,value],i)=>{const x=34+i*116,height=48+Math.log1p(value)/Math.log1p(max)*155,base=290,count=Math.max(3,Math.round(height/18));out+=`<text x="${x+42}" y="${base-height-16}" text-anchor="middle" class="t" font-size="15">${value}</text>`;for(let j=0;j<count;j++){const yy=base-(j+1)*Math.min(18,height/count);out+=`<rect class="tile" style="animation-delay:${(i*11+j)*45}ms" x="${x+14}" y="${yy}" width="56" height="14" rx="3" fill="${c.shades[Math.min(4,Math.floor((j/count)*5))]}"/>`;}out+=`<text x="${x+42}" y="316" text-anchor="middle" class="m" font-size="10">${label}</text>`;});return out;
});
await save('languages','Top languages',630,350,(w,h,c)=>{
 let grid='',legend='',cells=Array.from({length:100},(_,i)=>i); const perc=langs.map(l=>({...l,pct:Math.round(l.size/totalLang*100)})); let counts=perc.map(x=>x.pct); counts[counts.length-1]+=100-counts.reduce((a,b)=>a+b,0);let idx=0;
 for(let i=0;i<perc.length;i++)for(let n=0;n<Math.max(0,counts[i]);n++){if(idx>=100)break;const x=32+(idx%10)*24,y=62+Math.floor(idx/10)*24;grid+=`<rect class="tile" style="animation-delay:${idx*18}ms" x="${x}" y="${y}" width="18" height="18" rx="3" fill="${perc[i].color||c.shades[3]}"/>`;idx++;}
 perc.forEach((l,i)=>{const y=321+(i%3)*0;legend+=`<rect x="${34+i*115}" y="310" width="8" height="8" rx="2" fill="${l.color||c.shades[3]}"/><text x="${46+i*115}" y="319" class="m" font-size="10">${escape(l.name)} ${counts[i]}%</text>`;});
 return `<text x="32" y="39" class="t" font-size="19">Languages</text>${sample?'<text x="594" y="39" text-anchor="end" class="m" font-size="11">SAMPLE DATA</text>':''}${grid}${legend}<text x="32" y="296" class="m" font-size="11">100 squares · 1% each</text>`;
});
await save('streak','Contribution streak',1280,310,(w,h,c)=>{
 let grid=''; const startX=36,startY=62,cell=14,gap=4;calendar.forEach((d,i)=>{const x=startX+Math.floor(i/7)*(cell+gap),y=startY+(d.weekday??i%7)*(cell+gap);const level=d.contributionCount===0?0:Math.min(4,Math.ceil(d.contributionCount/3));const onStreak=i>=streak.bestStart&&i<streak.bestStart+streak.best;grid+=`<rect class="tile" style="animation-delay:${(i%50)*14}ms" x="${x}" y="${y}" width="${cell}" height="${cell}" rx="3" fill="${c.shades[level]}"${onStreak?' stroke="'+c.text+'" stroke-width="1.2"':''}/>`;});
 const x=850;return `<text x="32" y="38" class="t" font-size="20">Contribution year</text>${sample?'<text x="820" y="38" text-anchor="end" class="m" font-size="12">SAMPLE DATA</text>':''}${grid}<text x="${x}" y="99" class="m" font-size="13">TOTAL CONTRIBUTIONS</text><text x="${x}" y="133" class="t" font-size="27">${totalContrib.toLocaleString()}</text><text x="${x}" y="177" class="m" font-size="13">CURRENT STREAK</text><text x="${x}" y="208" class="t" font-size="22">${streak.current} days</text><text x="${x}" y="245" class="m" font-size="13">LONGEST STREAK</text><text x="${x}" y="275" class="t" font-size="22">${streak.best} days</text><text x="36" y="285" class="m" font-size="12">${fmtDate(calendar[0].date)} — ${fmtDate(calendar.at(-1).date)}</text>`;
});
await save('projects-heading','Selected projects',1280,94,(w,h,c)=>`<text x="30" y="53" class="t" font-size="23">Selected projects</text><text x="1248" y="53" text-anchor="end" class="m" font-size="14">INFRASTRUCTURE · DELIVERY · AUTOMATION</text>`);
for(let i=0;i<config.projects.length;i++){
 const p=config.projects[i]; await save(`project-${i+1}`,p.name,630,205,(w,h,c)=>{
 let tags='',max=3;(p.tags||[]).slice(0,max).forEach((t,j)=>{const x=24+j*142;tags+=`<rect x="${x}" y="157" width="132" height="25" rx="5" fill="${c.shades[0]}"/><text x="${x+9}" y="174" class="m" font-size="11">${escape(t)}</text>`;});
 return `<text x="24" y="40" class="t" font-size="18">${escape(p.name.slice(0,30))}</text><text x="24" y="78" class="m" font-size="13">${escape(p.description.slice(0,76))}</text><circle cx="31" cy="116" r="6" fill="${langs.find(l=>l.name===p.language)?.color||c.shades[3]}"/><text x="45" y="121" class="m" font-size="12">${escape(p.language)}</text>${tags}<text x="599" y="38" text-anchor="end" class="m" font-size="12">↗</text>`;
 });
}
for(let i=0;i<config.links.length;i++){const link=config.links[i];await save(`link-${i+1}`,link.label,300,78,(w,h,c)=>`${svgIcon(link.icon,20,22,30,c.shades[3])}<text x="66" y="47" class="t" font-size="15">${escape(link.label)}</text><text x="276" y="47" text-anchor="end" class="m" font-size="12">OPEN ↗</text>`);}
await save('footer','Build status',1280,108,(w,h,c)=>{
 let blocks='';for(let i=0;i<36;i++)blocks+=`<rect class="tile" style="animation-delay:${i*45}ms" x="${30+i*19}" y="55" width="13" height="13" rx="3" fill="${i<30?c.shades[3]:c.shades[0]}"/>`;
 return `<text x="32" y="35" class="t" font-size="15">$ git push origin main</text>${blocks}<text x="770" y="68" class="m" font-size="14">Everything up-to-date</text>`;
});
// Cards in source list were written before font was assigned on first pass; refresh their font-face payload.
for(const f of files){for(const mode of ['light','dark']){const p=resolve(cardsDir,`${f.id}-${mode}.svg`);let s=await readFile(p,'utf8');s=s.replace('base64,) format','base64,'+fontB64+') format');await writeFile(p,s);}}
const picture=(id,alt,href)=>{const f=files.find(x=>x.id===id);const images=`<picture><source media="(prefers-color-scheme: dark)" srcset="profile/cards/${id}-dark.svg"><img src="profile/cards/${id}-light.svg" width="${f.w}" height="${f.h}" alt="${escape(alt)}" style="max-width:100%;height:auto;display:block"></picture>`;return href?`<a href="${escape(href)}">${images}</a>`:images;};
const cardSection=(id,alt,href=null)=>`<td width="49%" valign="top">${picture(id,alt,href)}</td>`;
let readme=`<!-- Generated by profile/render.mjs. Edit profile/config.json, then run npm run render. -->\n# ${config.name} · ${config.role}\n\n${picture('header',`${config.name}, ${config.role}, based in ${config.location}`)}\n\n${picture('about','About me shown as a git log timeline')}\n\n${picture('stack','Technology stack')}\n\n<table><tr>${cardSection('stats','GitHub commits, pull requests, issues, stars and repositories')}${cardSection('languages','Top language composition')}</tr></table>\n\n${picture('streak','Contribution calendar and current and longest streaks')}\n\n${picture('projects-heading','Selected projects heading')}\n\n<table><tr>${cardSection('project-1',config.projects[0].name,config.projects[0].url)}${cardSection('project-2',config.projects[1].name,config.projects[1].url)}</tr><tr>${cardSection('project-3',config.projects[2].name,config.projects[2].url)}${cardSection('project-4',config.projects[3].name,config.projects[3].url)}</tr></table>\n\n<table><tr>${config.links.map((l,i)=>`<td width="23%" align="center">${picture(`link-${i+1}`,`${l.label} link`,l.url)}</td>`).join('')}</tr></table>\n\n${picture('footer','Git push status: Everything up-to-date')}\n`;
await writeFile(resolve(root,'README.md'),readme);
console.log(`Rendered ${files.length} cards in light and dark themes; updated README.md${sample?' (sample labels included because profile/data/github.json is absent)':''}.`);
