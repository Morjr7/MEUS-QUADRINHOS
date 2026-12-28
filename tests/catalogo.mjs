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
