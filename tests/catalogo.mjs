import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { join } from 'node:path'
const root=existsSync('dist/catalogo.js')?'dist':'.'
const rows=JSON.parse(readFileSync(join(root,'catalogo.js'),'utf8').replace(/^const livros=/,''))
const paths=new Set(), assets=new Set(), series=new Set(), hashes=new Set()
let pages=0, total=0
for(const [hero,group,number,category,path,price,img,count,size,width,height] of rows){
 assert.equal(path.split('/')[0],hero)
 assert.equal(path.split('/')[1],group)
 assert.equal(path.split('/')[2].match(/\d+/)[0],number)
 assert.equal(price,150)
 assert(Number.isInteger(category)&&Number.isInteger(img)&&count>0&&size>0)
 assert(width>0 && height===1920)
 assert(!paths.has(path)&&!assets.has(img))
 paths.add(path);assets.add(img);series.add(hero+'/'+group)
 pages+=count; total+=price
 for(const [dir,h] of [['capas',1920],['mini',600],['previas',1250]]){
  const data=readFileSync(join(root,dir,img+'.webp'))
  assert.equal(data.toString('ascii',0,4),'RIFF')
  assert.equal(data.toString('ascii',8,12),'WEBP')
  assert.equal(data.readUInt32LE(4)+8,data.length)
  const offset=data.indexOf(Buffer.from([0x9d,0x01,0x2a]),20)
  assert(offset>0)
  assert.equal(Math.max(data.readUInt16LE(offset+3)&16383,data.readUInt16LE(offset+5)&16383),h)
  if(dir==='capas')hashes.add(createHash('sha256').update(data).digest('hex'))
 }
}
assert.equal(rows.length,109)
assert.equal(series.size,16)
assert.equal(hashes.size,rows.length)
assert.equal(total,16350)
assert.equal(pages,2818)
console.log({edicoes:rows.length,grupos:series.size,paginas:pages,imagens:3*rows.length,centavos:total})
const indice=JSON.parse(readFileSync(join(root,'edicoes.js'),'utf8').replace(/^const indicePDF=/,''))
assert.equal(Object.keys(indice).length,rows.length)
assert.deepEqual(new Set(Object.values(indice)),assets)
assert(Object.keys(indice).every(key=>/^[0-9a-f]{64}$/.test(key)))
for(const file of ['pdfjs/pdf.min.mjs','pdfjs/pdf.worker.min.mjs','pdfjs/LICENSE.txt','estante.js','ajustes.js'])assert(existsSync(join(root,file)))
const logic=readFileSync(join(root,'ajustes.js'),'utf8')
const pick=logic.slice(logic.indexOf('function cartSelection'),logic.indexOf('let pendingCart'))
const imgBook=new Map(rows.map((row,id)=>[row[6],{id}]))
const select=new Function('imgBook','books',pick+';return cartSelection')(imgBook,rows)
const wrap=edicoes=>JSON.stringify({loja:'meus-quadrinhos',versao:1,edicoes})
assert.deepEqual(select(wrap([10,10,23,85])),[10,23,85].map(img=>imgBook.get(img).id))
for(const bad of [wrap([]),wrap([1,256]),wrap(['1']),wrap([null]),wrap([-1]),'{}','null','x'])assert.throws(()=>select(bad))
console.log('Estante e recuperação do carrinho validadas')
const searchLogic=logic.slice(logic.indexOf('function searchTerms'),logic.indexOf('function showResults'))
const lookup=new Function('normal',searchLogic+';return (b,q)=>matchesTerms(b,searchTerms(q))')(s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase())
const query=(text)=>rows.filter(([hero,serie,n])=>lookup({query:(hero+' '+serie).toLowerCase(),serie,n},text))
assert.deepEqual(query('Blade vol. 2 cap. 01').map(r=>r[6]),[0])
assert.deepEqual(query('Blade volume 03 #2').map(r=>r[1]),['Volume 03'])
assert.deepEqual(query('Cable 2020 capítulo 2').map(r=>+r[2]),[2])
assert.equal(query('Cable 2020 capítulo 999').length,0)
console.log('Busca por volume, ano e capítulo validada')
