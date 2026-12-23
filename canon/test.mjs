const addEventListener=()=>{}
import fs from 'node:fs'
import assert from 'node:assert/strict'
import http from 'node:http'
let handler
http.createServer=f=>{handler=f;return {listen(){}}}
async function originalFetch(url,options){
let status,body
await handler({method:'POST',url:'/api/chat',headers:{origin:options.headers.Origin,'content-type':'application/json'},setEncoding(){},async *[Symbol.asyncIterator](){yield options.body}},{setHeader(){},writeHead(s){status=s},end(b){body=b}})
return new Response(body,{status})
}
process.env.OPENAI_API_KEY='mock'
let choices,request
global.fetch=async (url,options)=>{
 if(!url.startsWith('https://api.openai.com'))return originalFetch('http://127.0.0.1:8787/api/chat',{...options,headers:{...options.headers,Origin:'https://zgarok.github.io'}})
 request=JSON.parse(JSON.parse(options.body).input)
 return Response.json({status:'completed',output:[{content:[{type:'output_text',text:JSON.stringify({message:'<b>Ответ</b>',choices})}]}]})
}
await import(new URL('./server.mjs',import.meta.url))
const window={addEventListener(){}},location={hostname:'zgarok.github.io'},document={createElement(){return {setAttribute(){}}},addEventListener(){},getElementById(){},querySelector(){return {}}}
const src=fs.readFileSync(new URL('./index.html',import.meta.url),'utf8').split('<script>')[1].split('</script>')[0]
new Function(src)
eval(src.slice(0,src.lastIndexOf('render();'))+'Object.assign(window,{B,ROWS,demoSrc,dlAsk,dlStart,applySrc,renderPanel});renderMain=()=>{};renderPanel=()=>{};}')
const {S,B,ROWS,demoSrc,dlAsk,dlStart,applySrc}=window
const group=Object.values(ROWS).find(r=>r.ai&&r.kids.length&&B[r.ai])
const c=group.ai
S.ai=true;S.panel=c;applySrc(c,demoSrc().id)
const choice=id=>({id,selected:true,reason:'test'})
choices=[choice(group.kids[0])]
dlStart(c)
while(S.dl.typing)await new Promise(r=>setTimeout(r,20))
assert.deepEqual(B[c].rows,[group.kids[0]])
assert(!JSON.stringify(request).includes('"v":'))
assert(S.dl.msgs[0].html.includes('&lt;'))
choices=[choice('unknown')]
await dlAsk('ещё')
assert.deepEqual(B[c].rows,[group.kids[0]])
choices=[choice(group.id),choice(group.kids[1])]
await dlAsk('ещё')
assert.deepEqual(B[c].rows,[group.kids[0]])
choices=[choice(group.id)]
const pending=dlAsk('группа')
B[c].rows=[]
await pending
assert.deepEqual(B[c].rows,[])
await dlAsk('группа')
assert.deepEqual(B[c].rows,[group.id])
assert.equal(B[c].st,'draft')
window.renderPanel()
console.log('PASS',request.rows.length)
process.exit()
