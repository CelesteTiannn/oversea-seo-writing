// macOS, Node 22+. No network or project writes.
const fs=require('node:fs'),path=require('node:path'),os=require('node:os')
const {execFileSync:exec}=require('node:child_process')
const {inflateRawSync,crc32}=require('node:zlib')
const clean=t=>titleName(t).toLowerCase()
const titleName=t=>t.trim().normalize('NFC').replace(/[^\p{L}\p{N}]+/gu,'-').replace(/^-|-$/g,'')
const slot=t=>{let m=clean(t).match(/(?:^|-)(feature|use-?case|how-?to|step|header|hero)s?-?(\d+)?(?:-|$)/);if(!m)return '';return /hero|header/.test(m[1])?'Hero':(m[1]=='feature'?'Feature ':m[1].startsWith('use')?'Use Case ':'Step ')+(m[2]?Number(m[2]):'')}
/* Parse only image-bearing headings; retain exact heading text for display. */
function parseCopy(source) {
  const result = { map: Object.create(null), entries: [], sections: [], seoTitle: '' };
  let group = '', counters = { Feature: 0, 'Use Case': 0, Step: 0 }, current = null;
  let sectionCandidate = null;
  const lines = source.replace(/\r/g, '').split('\n');
  const strip = s => s.replace(/\*\*/g, '').replace(/__+/g, '').replace(/&#x20;|&nbsp;/gi, ' ').trim();
  function add(key, title) {
    if (!title || result.map[key]) return;
    current = { key, title, body: [], cta: '' };
    result.map[key] = title;
    result.entries.push(current);
  }
  function headingLike(s) {
    if (s.length > 110 || /[。！？]$/.test(s)) return false;
    const words = s.match(/[A-Za-z][A-Za-z’'-]*/g) || [];
    if (!words.length || words.length > 16) return false;
    const meaningful = words.filter(w => !/^(a|an|the|and|or|for|to|of|in|on|with|your|my|from|by|across|at|is)$/i.test(w));
    return meaningful.length && meaningful.filter(w => /^[A-Z]/.test(w)).length / meaningful.length >= .6;
  }
  for (let raw of lines) {
    const md = raw.match(/^\s*(#{1,6})\s+/);
    let t = strip(raw.replace(/^\s*#{1,6}\s+/, ''));
    if (!t) continue;
    const section = t.replace(/^Part\s*\d+\s*[｜|:：.\-–—]+\s*/i, '').trim();
    if (/^seo\s*(meta|metadata)|^meta\s*(description|title)?$/i.test(section)) { group = 'Meta'; if(!result.sections.includes('Meta'))result.sections.push('Meta'); current = null; continue; }
    const seo = t.match(/^(?:SEO\s*Title)\s*[:：]\s*(.+)$/i);
    if (seo) { result.seoTitle = seo[1].trim(); continue; }
    if (/^(?:Primary\s*Keyword|Meta\s*Description)\s*[:：]/i.test(t)) continue;
    if (/^(?:Hero|Header)(?:\s*[:：])?$/i.test(section)) { group='Hero'; current=null; sectionCandidate=null; continue; }
    if (/^Features?(?:\s*[:：])?$/i.test(section)) { group='Feature'; current=null; sectionCandidate=null; continue; }
    if (/^Use\s*Cases\b(?:.*)?$/i.test(section) || /^Use\s*Case\s*[:：]?$/i.test(section)) { group='Use Case'; current=null; sectionCandidate=null; continue; }
    if (/^(?:How\s*to|Steps?)(?:\s*[:：])?$/i.test(section)) { group='Step'; current=null; sectionCandidate=null; continue; }
    if (/^(?:FAQs?|Frequently Asked Questions|Bottom CTA|User Reviews|Why)(?:\b|\s)/i.test(section)) { group='Other';current=null;sectionCandidate=null;continue; }
    if (/^CTA\s*[:：]/i.test(t)) { if(current)current.cta=t.replace(/^CTA\s*[:：]\s*/i,''); continue; }
    let match=t.match(/^(Feature|Use\s*Case|Step|How\s*to)\s*0*(\d+)\s*(?:[.：:｜|—–-]\s*|\s+)(.+)$/i);
    if (match && group!=='Other' && group!=='Meta') {
      let g=/^feature/i.test(match[1])?'Feature':/^use/i.test(match[1])?'Use Case':'Step';
      group=g;let n=Number(match[2]);
      if(n===1 && result.map[g+' 1']) { result.entries=result.entries.filter(e=>!e.key.startsWith(g+' ')); for(const k of Object.keys(result.map))if(k.startsWith(g+' '))delete result.map[k]; counters[g]=0; }
      counters[g]=Math.max(counters[g],n);sectionCandidate=null;add(g+' '+n,match[3].trim());if(current)current.explicit=true;continue;
    }
    if (!group || group==='Meta' || group==='Other') continue;
    if(group==='Hero') { if(!result.map.Hero) add('Hero',t); else if(current)current.body.push(t);continue; }
    if(group==='Use Case' && /^let[’']?s\s+(?:explore|discover)\b/i.test(t)){current=null;sectionCandidate=t;continue;}
    if (md && md[1].length<=2) { current=null; sectionCandidate=t;continue; }
    const isHeading = (md && md[1].length>=3) || (!current?.explicit && headingLike(t) && !/^[A-Z][a-z]+ [a-z].*[.!?]$/.test(t));
    if(isHeading){
      if(current && !current.body.length && !current.explicit && !(md && md[1].length>=3)) {
        delete result.map[current.key];result.entries.pop();counters[group]--;sectionCandidate=current.title;current=null;
      }
      add(group+' '+(++counters[group]),t);if(current)current.explicit=!!md;continue;
    }
    if(current)current.body.push(t);
  }
  return result;
}
function unpack(file){
 if(fs.statSync(file).size>250e6)throw Error('ZIP 超过 250 MB')
 const buf=fs.readFileSync(file),u=i=>buf.readUInt16LE(i),l=i=>buf.readUInt32LE(i)
 let p=buf.length-22,total=0,images=[]
 while(p>=0&&l(p)!==0x06054b50)p--
 if(p<0||u(p+10)>2000)throw Error('请选择标准 ZIP')
 let j=l(p+16)
 for(let i=0;i<u(p+10);i++){
  if(l(j)!==0x02014b50)throw Error('ZIP 格式错误')
  const n=buf.toString('utf8',j+46,j+46+u(j+28)),off=l(j+42),m=u(j+10),len=l(j+20),size=l(j+24),crc=l(j+16),flags=u(j+8)
  j+=46+u(j+28)+u(j+30)+u(j+32)
  if(!/\.(jpg|jpeg|webp|png)$/i.test(n)||/(__MACOSX|^\.|\/\.)/.test(n))continue
  if((total+=size)>400e6||![0,8].includes(m)||!size||(flags&1)||l(off)!==0x04034b50)throw Error('请使用无密码普通 ZIP，图片合计不超过 400 MB')
  const start=off+30+u(off+26)+u(off+28),raw=buf.subarray(start,start+len)
  const data=m?inflateRawSync(raw,{maxOutputLength:size}):raw
  if(data.length!==size||crc32(data)!==crc)throw Error('ZIP 校验失败')
  images.push({source:n,data})
 }
 if(!images.length)throw Error('没有可用图片')
 return images
}
const sips=(...args)=>exec('/usr/bin/sips',args,{encoding:'utf8',timeout:45000})
function props(file){
 const info=sips('-g','pixelWidth','-g','pixelHeight','-g','hasAlpha','-g','format',file)
 const width=Number(info.match(/pixelWidth: (\d+)/)?.[1]),height=Number(info.match(/pixelHeight: (\d+)/)?.[1])
 if(!width||!height||width*height>8e7||!/format: (jpeg|png|webp)\b/.test(info))throw Error('不支持的图像或尺寸')
 return {width,height,alpha:/hasAlpha: yes/i.test(info)}
}
function compress(src,bytes,ext,tmp){
 const meta=props(src)
 if(bytes<=300000)return {data:fs.readFileSync(src),ext}
 const fmt=meta.alpha?'png':'jpeg',out=path.join(tmp,'encode.'+(meta.alpha?'png':'jpg'))
 let edge=Math.max(meta.width,meta.height)
 for(let attempt=0;attempt<15;attempt++){
  let lo=58,hi=96,best
  while(lo<=hi){
   const q=Math.floor((lo+hi)/2)
   sips('-s','format',fmt,...(meta.alpha?[]:['-s','formatOptions',String(q)]),...(attempt?['-Z',String(edge)]:[]),src,'--out',out)
   const r=fs.readFileSync(out)
   if(r.length<=300000){best=r;lo=q+1}else hi=q-1
   if(meta.alpha)break
  }
  if(best)return {data:best,ext:meta.alpha?'png':'jpg'}
  edge=Math.floor(edge*.85)
 }
 throw Error('无法压到 300 KB 以内')
}
function imageStem(key,title,prefix=''){
 const step=/^Step\s*0*([1-9]\d*)$/i.exec(key.trim())
 const body=step?clean(title).replace(/^(?:step-?\d+-)+/i,''):clean(title)
 return (step?'step'+step[1].padStart(2,'0')+'-':'')+(prefix?clean(prefix)+'-':'')+body
}
function main(){
 const [zip,copy,prefix]=process.argv.slice(2)
 if(!zip)throw Error('用法: node prepare.cjs 图片.zip [文案.md 或匹配.json] [可选前缀]')
 const map=!copy?{}:/\.json$/i.test(copy)?JSON.parse(fs.readFileSync(copy,'utf8')):parseCopy(fs.readFileSync(copy,'utf8')).map
 const imgs=unpack(zip),root=fs.mkdtempSync(path.join(os.tmpdir(),'virash-images-')),rows=[],seen=new Set()
 fs.mkdirSync(path.join(root,'upload'))
 try{
 for(const [i,{source,data}] of imgs.entries()){
  const ext=path.extname(source).slice(1).toLowerCase(),stem=path.basename(source,path.extname(source))
  const key=slot(stem),title=map[source]||map[key]||'',base=clean(title)
  const src=path.join(root,'input.'+ext)
  fs.writeFileSync(src,data)
  const result=compress(src,data.length,ext,root)
  const name=imageStem(key,title,prefix)+'.'+result.ext
  const ready=!!base&&!name.includes("-.")&&!seen.has(name)&&Buffer.byteLength(name)<240
  const file=ready?'upload/'+name:'review-'+(i+1)+'.'+result.ext
  if(base&&seen.has(name))throw Error('重复名称，请提供逐文件映射：'+name)
  if(ready)seen.add(name)
  const dest=path.join(root,file)
  fs.writeFileSync(dest,result.data,{flag:'wx'})
  rows.push({source,key,title,file,ready,original:data.length,bytes:result.data.length,...props(dest)})
  fs.unlinkSync(src)
 }
 for(const f of ['encode.jpg','encode.png'])fs.rmSync(path.join(root,f),{force:true})
 fs.writeFileSync(path.join(root,'manifest.json'),JSON.stringify(rows,null,2))
 console.log(JSON.stringify({root,count:rows.length,review:rows.filter(x=>!x.ready).length}))
 }catch(e){fs.rmSync(root,{recursive:true,force:true});throw e}
}
if(require.main===module)main()
module.exports={imageStem,slot,parseCopy,clean,unpack}
