// node progress.cjs <job directory> <step> <state> [note] [beta URL]
const fs=require('node:fs'),path=require('node:path'),os=require('node:os')
const [dir,step,state,note='',beta]=process.argv.slice(2)
const root=fs.realpathSync(dir)
if(path.dirname(root)!==fs.realpathSync(os.tmpdir())||!/^virash-images-[\w-]+$/.test(path.basename(root)))throw Error('Invalid job directory')
const job=JSON.parse(fs.readFileSync(path.join(root,'job.json'),'utf8'))
if(fs.realpathSync(job.root)!==root||!['library','alt','draft','verify','preview','beta'].includes(step)||!['running','done','blocked'].includes(state))throw Error('Invalid job or status')
const file=path.join(root,'progress.json')
const data=fs.existsSync(file)?JSON.parse(fs.readFileSync(file,'utf8')):{id:job.id,steps:{}}
if(data.id!==job.id)throw Error('Wrong job')
if(beta){
 const u=new URL(beta)
 if(u.origin!=='https://beta.virash.ai'||u.username||u.password||job.scope!=='beta')throw Error('Invalid Beta URL')
 data.beta=u.href
}
data.updated=new Date().toISOString()
data.steps[step]={state,note:note.slice(0,180)}
const tmp=file+'.'+process.pid
fs.writeFileSync(tmp,JSON.stringify(data),{flag:'wx'})
fs.renameSync(tmp,file)
