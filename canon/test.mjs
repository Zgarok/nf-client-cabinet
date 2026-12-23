// Exercises the real importer, UI state and API handler without network, keys or paid calls.
import fs from 'node:fs'
import assert from 'node:assert/strict'
import http from 'node:http'
let handler,choices=[],request,resolveRequest,failure
http.createServer=f=>{handler=f;return {on(){return this},listen(){}}}
async function call(path,body,origin='https://zgarok.github.io'){
 let status,output
 await handler({method:'POST',url:path,headers:{origin,'content-type':'application/json'},setEncoding(){},async *[Symbol.asyncIterator](){yield body}},{setHeader(){},writeHead(s){status=s},end(b){output=b}})
 return new Response(output,{status})
}
process.env.OPENAI_API_KEY='mock'
global.fetch=async (url,options)=>{
 if(failure==='offline')throw new TypeError('Connection refused')
 if(!url.startsWith('https://api.openai.com'))return call(new URL(url).pathname,options.body)
 assert.equal(options.headers.Authorization,'Bearer mock')
 if(failure==='quota')return Response.json({error:{code:'insufficient_quota'}},{status:429})
 if(failure==='auth')return Response.json({error:{message:'do not echo this'}},{status:401})
 if(url.includes('/models/'))return Response.json({})
 request=JSON.parse(JSON.parse(options.body).input)
 if(resolveRequest)await new Promise(r=>resolveRequest=r)
 return Response.json({status:'completed',output:[{content:[{type:'output_text',text:JSON.stringify({message:'<b>Ответ</b>',choices})}]}]})
}
await import(new URL('./server.mjs',import.meta.url))
const elems={}
const element=id=>elems[id]??={style:{},dataset:{},setAttribute(){},addEventListener(){},showModal(){this.open=true},close(){this.open=false},scrollIntoView(){},focus(){}}
const doc={createElement:element,addEventListener(){},getElementById:element,querySelectorAll:()=>[],querySelector:s=>['.rtw','#fhead','.cn-side','#client iframe'].includes(s)?null:element(s.slice(1))}
const src=fs.readFileSync(new URL('./index.html',import.meta.url),'utf8').split('<script>')[1].split('</script>')[0]
let allowAI=false
const w={addEventListener(){},scrollTo(){}}
Function('document','window','location','addEventListener','confirm',src.replace('Object.assign(window,{S,','Object.assign(window,{sheetRef,ALL,TABS,ITEMS,SheetReader,canon,MON:()=>MON,B,ROWS,dlAsk,sourceRows,S,'))(doc,w,{hostname:'zgarok.github.io'},()=>{},()=>allowAI)
const {S,SheetReader,B,ROWS}=w
assert.equal(S.srcs.length,0)
assert.equal(Object.values(ROWS).filter(r=>r.src).length,0)
assert.match(element('main').innerHTML,/Канон пока не настроен/)
w.goResult()
assert.match(element('main').innerHTML,/Выручка/)
assert.equal(w.ALL.length,48)
assert.deepEqual(w.TABS.map(([k])=>[k,w.ITEMS(k).length]),[['cf',9],['pl',19],['bs',20]])
assert(w.ALL.every(k=>!B[k].src&&!B[k].rows.length&&!B[k].st))
assert.match(element('main').innerHTML,/Найти показатель/)
assert.match(element('main').innerHTML,/Операционные поступления/)
w.openMP()
assert.match(element('main').innerHTML,/Выбор периода/)
w.ppPick(19);w.ppApply()
assert.match(element('main').innerHTML,/Август 2026/)
w.mGo(20)
assert.match(element('main').innerHTML,/Сентябрь 2026/)
S.fq='Операционные поступления';w.render()
assert.doesNotMatch(element('main').innerHTML,/Выручка/)
S.fq='';w.render()
w.openInd('CF.OP.IN')
assert.match(element('drawer').innerHTML,/Ссылка на Google-таблицу/)
assert.doesNotMatch(element('drawer').innerHTML,/value="https:/)
assert.equal(w.sheetRef('https://docs.google.com/spreadsheets/d/TEST_document_123456/edit#gid=42').url,'https://docs.google.com/spreadsheets/d/TEST_document_123456/export?format=xlsx')
assert.equal(w.sheetRef('https://docs.google.com/spreadsheets/d/e/TEST_document_123456/pubhtml?gid=42&single=true').url,'https://docs.google.com/spreadsheets/d/e/TEST_document_123456/pub?output=csv&gid=42')
assert.throws(()=>w.sheetRef('https://example.org/spreadsheets/d/TEST_document_123456/edit'))
for(const tab of ['Google Таблица','Финтабло','Excel'])assert(element('drawer').innerHTML.includes(tab))
w.sourceType('xl')
assert.match(element('drawer').innerHTML,/Выберите файл/)
w.closeP()
if(process.argv.includes('--ui-only')){
 console.log('PASS: empty state, 48 indicators in original order, search, months, Google Sheets link field, Excel field')
 process.exit(0)
}
async function attach(f){
 w.startAdding(true)
 w.sourceType('xl')
 w.chooseFile(f)
 await w.connectSrc()
 assert(!S.fileError,S.fileError)
}
const file=(s,n='test.csv')=>new File([s],n)
const a=file('Статья;Январь 2026;Февраль 2026\nПродажи;"1 234,56";78901\nПени;0;(35,1)\n<img src=x>;12;4','secret.csv')
const b=file('Дата,Статья,Сумма\n2025-11-01,Аренда,80\n2026-02-25,Платёж,951')
const test=(await SheetReader.load(b))[0]
assert.equal(test.config.mode,'long')
assert.equal(test.result.rows.length,2)
assert.equal(test.result.keys[0],2025*12+10)
const pf=(await SheetReader.load(file('Статья;Янв 2026;Янв 2026;Фев 2026;Фев 2026\n;План;Факт;План;Факт\nПродажи;10;12;20;22')))[0]
assert.deepEqual(Object.values(pf.result.rows[0].values),[12,22])
assert.deepEqual(Object.values(SheetReader.parse(pf,{...pf.config,variant:'plan'}).rows[0].values),[10,20])
w.openInd('PL.REV')
await attach(a)
assert.match(element('drawer').innerHTML,/&lt;img/)
await attach(b)
w.closeP()
assert.equal(S.srcs.length,2)
assert.deepEqual(w.MON().slice(-4),['Ноя 2025','Дек 2025','Янв 2026','Фев 2026'])
assert.equal(Object.values(B).filter(b=>b.rows.length).length,0)
const [first,second]=S.srcs
const [sales,fine]=first.ids
assert.equal(ROWS[sales].v.at(-2),1234.56)
assert.equal(ROWS[fine].v.at(-1),-35.1)
assert.equal(ROWS[fine].v.at(-2),0)
const c='PL.REV'
w.openInd(c);w.pickSrc(first.id)
assert.match(element('drawer').innerHTML,/Продажи/)
assert.doesNotMatch(element('drawer').innerHTML,/Аренда/)
w.toggleRow(sales);w.confirmP()
assert.equal(w.canon().V[c].at(-1),78901)
w.selRow(c);w.openInd(c);w.pickSrc(second.id);w.closeP()
assert.deepEqual(B[c].rows,[sales])
w.removeSrc(second.id)
assert.equal(w.canon().V[c].at(-2),1234.56)
assert.equal((await call('/api/check','{}','https://invalid.example')).status,403)
assert.equal((await call('/api/check','{}')).status,200)
let health,opts={}
await handler({method:'GET',url:'/status',headers:{}},{writeHead(n){assert.equal(n,200)},end(v){health=v}})
assert.match(health,/Ключ введён/)
assert.doesNotMatch(health,/mock/)
await handler({method:'OPTIONS',url:'/api/chat',headers:{origin:'https://zgarok.github.io','access-control-request-private-network':'true'}},{setHeader(k,v){opts[k]=v},writeHead(s){assert.equal(s,204)},end(){}})
assert.equal(opts['Access-Control-Allow-Origin'],'https://zgarok.github.io')
assert.equal(opts['Access-Control-Allow-Private-Network'],'true')
const choice=id=>({id,selected:true,reason:'test'})
choices=[choice(fine)]
allowAI=true;w.openInd('PL.FINE');w.aiOn(true)
await new Promise(r=>setImmediate(r))
assert.deepEqual(B['PL.FINE'].rows,[fine])
assert.equal(B['PL.FINE'].st,'draft')
assert(!/78901|secret.csv|Аренда/.test(JSON.stringify(request)))
assert(S.dl.msgs[0].html.includes('&lt;'))
for(const [kind,hint] of [['offline',/start-mac.command/],['auth',/не принял ключ/],['quota',/Проверить баланс API/]]){
 failure=kind
 await w.dlAsk('сообщение '+kind)
 assert.match(S.dl.msgs.at(-1).html,hint)
 assert.doesNotMatch(S.dl.msgs.at(-1).html,/do not echo this/)
 assert.deepEqual(B['PL.FINE'].rows,[fine])
}
failure=null
const beforeRetry=S.dl.msgs.filter(m=>m.me).length
w.dlChip('Повторить')
await new Promise(r=>setImmediate(r))
assert.equal(S.dl.msgs.filter(m=>m.me).length,beforeRetry)
assert.equal(request.history.at(-1).text,'сообщение quota')
assert.deepEqual(B['PL.FINE'].rows,[fine])
choices=[choice('unknown')]
await w.dlAsk('добавь ещё')
assert.deepEqual(B['PL.FINE'].rows,[fine])
choices=[choice(sales)]
resolveRequest=true
const pending=w.dlAsk('только продажи')
w.toggleRow(fine)
await new Promise(r=>setImmediate(r))
resolveRequest();resolveRequest=null
await pending
assert.deepEqual(B['PL.FINE'].rows,[])
w.closeP()
w.removeSrc(first.id)
assert.equal(Object.values(ROWS).filter(r=>r.src).length,0)
assert.equal(B[c].st,'')
if(process.argv[2]){
 const sample=new File([fs.readFileSync(process.argv[2])],'book.xlsx')
 const sheets=await SheetReader.load(sample)
 w.openInd(c);await attach(sample)
 assert.equal(S.srcs.length,1)
 console.log('Workbook:',sheets.filter(s=>s.on).map(s=>[s.result.rows.length,s.result.keys.length]))
 assert.equal(w.sourceRows(S.srcs[0].id).length,sheets.filter(s=>s.on).reduce((n,s)=>n+s.result.rows.length,0))
 if(!B[c].rows.length)w.toggleRow(S.srcs[0].ids[0]);w.confirmP()
}
console.log('PASS: import, periods, source selector, manual mapping, source isolation, model check, mocked chat, stale responses')
