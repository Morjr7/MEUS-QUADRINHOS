// Os PDFs escolhidos pelo leitor só são gravados no IndexedDB deste navegador.
const localShelf=new Set()
const imgBook=new Map(books.map(b=>[b.img,b]))
let cacheDB, storageReady=false, session=null, tempBook=null
const progressKey='mq-progresso-v1'
let progress={}
try{const v=JSON.parse(localStorage.getItem(progressKey));if(v&&typeof v==='object'&&!Array.isArray(v))progress=v}catch{}
function savedPage(b){
 const n=Number(progress[b.img]?.page)
 return Number.isInteger(n)&&n>0&&n<=b.pages?n:1
}
function database(){
 if(!cacheDB)cacheDB=new Promise((resolve,reject)=>{
  const req=indexedDB.open('mq-estante',1)
  req.onupgradeneeded=()=>req.result.createObjectStore('pdf')
  req.onerror=()=>reject(req.error)
  req.onsuccess=()=>resolve(req.result)
 })
 return cacheDB
}
async function files(action,key,data){
 const base=await database()
 return new Promise((resolve,reject)=>{
  const tx=base.transaction('pdf',action==='put'||action==='delete'?'readwrite':'readonly')
  const store=tx.objectStore('pdf')
  const req=action==='put'?store.put(data,key):action==='getAllKeys'?store.getAllKeys():store[action](key)
  tx.oncomplete=()=>resolve(req.result)
  tx.onabort=()=>reject(tx.error)
  tx.onerror=()=>reject(tx.error)
 })
}
async function loadShelf(){
 try{
  const keys=await files('getAllKeys')
  localShelf.clear()
  keys.forEach(k=>{if(imgBook.has(k))localShelf.add(k)})
  storageReady=true
 }catch{storageReady=false}
 if(mode==='estante')showShelf()
 if(mode==='inicio')resumeStrip()
}
function lastOpened(){
 return [...localShelf].map(img=>imgBook.get(img)).sort((a,b)=>(progress[b.img]?.time||0)-(progress[a.img]?.time||0))
}
function resumeStrip(){
 const recent=lastOpened().find(b=>progress[b.img]&&!db.read.includes(b.id))
 const area=$('#resume')
 area.innerHTML=recent&&mode==='inicio'&&!search.value&&page===1&&!shelf&&!$('aside input:checked')?
 button('openpdf',picture(recent)+'<span><small>Continuar na página '+savedPage(recent)+'</small><strong>'+recent.title+'</strong></span> →',recent.id,'resume-link'):''
}
function shelfCard(b){
 const current=savedPage(b),started=!!progress[b.img]
 const percent=started?Math.round(current*100/b.pages):0
 return '<article>'+button('openpdf',picture(b,false,true),b.id,'cover')+'<div class="info">'+button('detail',b.title,b.id,'title')+'<div class="sub">'+b.serie+'</div><progress max="100" value="'+percent+'"></progress><div class="meta">'+(started?'Pág. '+current+' de '+b.pages:b.pages+' páginas')+'</div>'+button('openpdf',started?'Continuar':'Ler agora',b.id,'red')+button('forget','Remover do dispositivo',b.id,'forget')+'</div></article>'
}
function showShelf(){
 const items=lastOpened()
 $('#cards').className='grid'
 $('#cards').innerHTML=items.map(shelfCard).join('')
 $('#pages').innerHTML=''
 $('#chips').innerHTML=''
 $('#series-info').innerHTML=''
 $('#discovery').hidden=true
 $('#resume').innerHTML=''
 $('h1').textContent='Minha estante'
 $('.hero p').textContent='Seus PDFs e marcadores neste navegador.'
 $('#shelfBox').innerHTML='<div><h2>'+(!items.length?'Traga seus quadrinhos':items.length+' '+(items.length===1?'HQ na estante':'HQs na estante'))+'</h2><p>Selecione PDFs que você já possui. Reconhecemos os arquivos originais das 109 edições do catálogo. O conteúdo fica somente neste navegador.</p></div>'+button('importpdf',icon('books')+' Associar PDFs','','red')
 $('#shelfNote').textContent=storageReady?'Ao limpar os dados do site, você perde as cópias locais. Guarde os originais.':'Se o armazenamento local estiver bloqueado, abra uma edição por vez nesta aba.'
}
function filePicker(){
 const input=$('#pdfInput')
 input.value=''
 input.click()
}
async function matchFile(file){
 if(!books.some(b=>livros[b.id][8]===file.size))return null
 const hash=await crypto.subtle.digest('SHA-256',await file.arrayBuffer())
 const hex=Array.from(new Uint8Array(hash),byte=>byte.toString(16).padStart(2,'0')).join('')
 return imgBook.get(indicePDF[hex])||null
}
let importing=false
async function importFiles(selected){
 if(importing||!selected.length)return
 importing=true
 let count=0,already=0,unknown=0,failed=0
 const completed=[];tempBook=null
 try{
  for(const [idx,file] of selected.entries()){
   $('#shelfNote').textContent='Verificando arquivo '+(idx+1)+' de '+selected.length+'…'
   let b
   try{b=await matchFile(file)}catch{failed++;continue}
   if(!b){unknown++;continue}
   if(localShelf.has(b.img)){already++;completed.push(b);continue}
   try{
    await files('put',b.img,file)
    localShelf.add(b.img);storageReady=true
    completed.push(b);count++
   }catch{failed++;if(selected.length===1)tempBook={book:b,file}}
  }
 }finally{importing=false}
 if(mode==='estante')showShelf()
 const msg=[count+' adicionados',already+' já na estante',unknown+' sem correspondência',failed+' com falha'].join(' · ')
 $('#shelfNote').textContent=msg
 if(mode!=='estante')return
 if(failed&&tempBook&&selected.length===1){
  modal('Armazenamento indisponível','<p>O arquivo foi reconhecido, mas não foi possível guardar uma cópia. Você pode ler nesta aba.</p>'+button('temporary','Ler sem guardar',tempBook.book.id,'red'))
 }else if(selected.length===1&&completed.length===1)await openPDF(completed[0])
 else if(unknown||failed)modal('Resultado da importação','<p>'+msg+'</p><p>Arquivos diferentes das edições cadastradas, incluindo versões recomprimidas, não são associados. Confira também o espaço livre do navegador.</p>'+button('close','Voltar à estante','','red'))
}
function endSession(){
 const old=session
 session=null
 if(old){old.render?.cancel();old.task?.destroy().catch(()=>{})}
}
function nextLocal(book){
 if(book.single)return
 return seriesOf(book).find(other=>Number(other.n)===Number(book.n)+1 && localShelf.has(other.img))
}
async function openPDF(book,temporary=false){
 endSession()
 const state={book,page:savedPage(book),zoom:1,revision:0}
 modal(book.title,'<div class="readerTools">'+button('backpage','← Anterior')+'<label>Pág. <input id="numberPage" type="number" inputmode="numeric" min="1" max="'+book.pages+'" value="'+state.page+'"> / '+book.pages+'</label>'+button('nextpage','Próxima →')+button('fitpdf','Largura')+'</div><div class="canvasArea" tabindex="0" aria-label="Página da HQ"><canvas></canvas></div><input id="scrub" aria-label="Ir para a página" type="range" min="1" max="'+book.pages+'" value="'+state.page+'"><p id="pageNote" aria-live="polite">Abrindo PDF…</p>','localreader')
 session=state
 const container=$('.canvasArea')
 let start
 container.addEventListener('touchstart',e=>{
  start=e.touches.length===1?[e.touches[0].clientX,e.touches[0].clientY]:null
 },{passive:true})
 container.addEventListener('touchend',e=>{
  if(start&&state===session&&state.zoom===1&&!e.touches.length&&e.changedTouches.length===1){
   const x=e.changedTouches[0].clientX-start[0],y=e.changedTouches[0].clientY-start[1]
   if(Math.abs(x)>55&&Math.abs(x)>Math.abs(y)*2)drawPage(session.page+(x<0?1:-1))
  }
  start=null
 },{passive:true})
 $('#scrub').oninput=e=>$('#pageNote').textContent='Ir à página '+e.target.value
 $('#scrub').onchange=e=>drawPage(e.target.value)
 try{
  const file=temporary?tempBook?.file:await files('get',book.img)
  if(!file)throw Error('PDF indisponível')
  await import('./pdfjs/compat.js')
  const pdf=await import('./pdfjs/pdf.min.mjs')
  pdf.GlobalWorkerOptions.workerSrc=new URL('pdfjs/worker.mjs',document.baseURI).href
  const data=new Uint8Array(await file.arrayBuffer())
  if(state!==session)return
  state.file=file
  state.task=pdf.getDocument({data,isEvalSupported:false,useWasm:false,disableFontFace:true,enableXfa:false})
  state.doc=await state.task.promise
  if(session!==state)return
  if(state.doc.numPages!==book.pages)throw Error('Total de páginas divergente')
  await drawPage(state.page)
 }catch{
  if(session!==state)return
  endSession();modal('Não foi possível abrir','<p>Verifique se este navegador ainda tem uma cópia do PDF e tente associar o arquivo novamente.</p>'+button('close','Fechar','','red'))
 }
}
// Dois JPEGs com erros de codificação. Os intervalos só valem para os arquivos
// reconhecidos pelo índice de assinaturas do catálogo.
const jpegRanges={'16/19':[6980430,7419599],'19/7':[2420826,2844661]}
async function renderEmbedded(s,target,canvas){
 const range=jpegRanges[s.book.img+'/'+target]
 if(!range)return false
 const url=URL.createObjectURL(s.file.slice(...range,'image/jpeg'))
 try{
  const image=new Image()
  image.src=url
  await image.decode()
  canvas.getContext('2d').drawImage(image,0,0,canvas.width,canvas.height)
  return true
 }catch{return false}
 finally{URL.revokeObjectURL(url)}
}
async function drawPage(requested){
 const s=session
 if(!s?.doc||!dlg.classList.contains('localreader'))return
 const target=Math.min(s.book.pages,Math.max(1,Math.floor(Number(requested)||s.page)))
 s.page=target
 const token=++s.revision
 s.render?.cancel()
 $('#numberPage').value=target;$('#scrub').value=target
 $('[data-act=backpage]').disabled=target===1
 const forward=$('[data-act=nextpage]')
 const next=target===s.book.pages?nextLocal(s.book):null
 forward.disabled=target===s.book.pages&&!next
 forward.textContent=next?'Cap. '+next.n+' →':'Próxima →'
 $('#pageNote').textContent='Carregando página '+target+'…'
 try{
  const p=await s.doc.getPage(target)
  if(session!==s||token!==s.revision)return
  const viewport=p.getViewport({scale:1}),area=$('.canvasArea')
  const width=area.clientWidth-8
  const fitted=Math.min(width,(area.clientHeight-10)*viewport.width/viewport.height)
  s.fitsWidth=width-fitted<20
  $('[data-act=fitpdf]').textContent=s.zoom===3?'Ajustar':s.zoom===2||s.fitsWidth?'Ampliar':'Largura'
  const display=s.zoom===1?fitted:s.zoom===2?width:Math.max(width*1.6,780)
  const scale=Math.min(2600,display*Math.max(1.5,devicePixelRatio))/viewport.width
  const v=p.getViewport({scale}),canvas=document.createElement('canvas')
  canvas.width=Math.ceil(v.width);canvas.height=Math.ceil(v.height);canvas.style.width=Math.floor(display)+'px'
  if(!await renderEmbedded(s,target,canvas)){
   if(session!==s||token!==s.revision)return
   s.render=p.render({canvasContext:canvas.getContext('2d'),viewport:v})
   await s.render.promise
  }
  if(session!==s||token!==s.revision)return
  area.replaceChildren(canvas);area.scrollTo(0,0)
  progress[s.book.img]={page:target,time:Date.now()}
  let stored=true
  try{localStorage.setItem(progressKey,JSON.stringify(progress))}catch{stored=false}
  $('#pageNote').textContent='Página '+target+' de '+s.book.pages+(stored?' · Marcador salvo':' · Marcador temporário')
  if(target===s.book.pages&&!db.read.includes(s.book.id)){db.read.unshift(s.book.id);save()}
  p.cleanup()
 }catch(e){if(session===s&&token===s.revision)$('#pageNote').textContent='Falha ao renderizar esta página. Tente outra página.'}
}
$('#pdfInput').onchange=e=>importFiles(Array.from(e.target.files))
document.addEventListener('change',e=>{if(e.target.id==='scrub')return
 if(e.target.id==='numberPage')drawPage(e.target.value)})
document.addEventListener('keydown',e=>{
 if(!session)return
 if(e.target.id==='scrub')return
 if(e.target.id==='numberPage'){if(e.key==='Enter')e.target.blur();return}
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();drawPage(session.page+(e.key==='ArrowRight'?1:-1))}
})
let resizeJob
window.addEventListener('resize',()=>{clearTimeout(resizeJob);resizeJob=setTimeout(()=>{if(session)drawPage(session.page)},150)})
dlg.addEventListener('close',()=>{
 if(!session||dlg.open)return
 endSession();tempBook=null
 if(mode==='estante')showShelf();else render()
})
document.addEventListener('click',async e=>{
 const el=e.target.closest('[data-act]')
 if(!el)return
 const b=books[+el.dataset.id]
 switch(el.dataset.act){
  case 'importpdf':filePicker();break
  case 'openpdf':openPDF(b);break
  case 'temporary':openPDF(b,true);break
  case 'backpage':if(session)drawPage(session.page-1);break
  case 'nextpage':
   if(session){
    const next=session.page===session.book.pages&&nextLocal(session.book)
    if(next)openPDF(next)
    else drawPage(session.page+1)
   }
   break
  case 'fitpdf':if(session){session.zoom=session.zoom===1&&session.fitsWidth?3:session.zoom%3+1;drawPage(session.page)}break
  case 'forget':modal('Remover cópia local?','<p>'+b.title+'</p><p>Seu PDF original e o marcador de página serão mantidos.</p><div class="tools">'+button('close','Cancelar','','secondary')+button('removefile','Remover cópia',b.id,'red')+'</div>');break
  case 'removefile':
   try{await files('delete',b.img);localShelf.delete(b.img);dlg.close();showShelf()}
   catch{notify('Não foi possível remover a cópia')}
   break
 }
})
