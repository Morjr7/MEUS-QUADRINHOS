const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const paths={books:'M3 4h4v16H3zM9 4h4v16H9zM15 5l4-1 3 15-4 1z',search:'M20 20l-5-5 M17 10A7 7 0 1 1 3 10A7 7 0 1 1 17 10',user:'M21 12a9 9 0 1 1-18 0a9 9 0 1 1 18 0 M6 18q6-8 12 0M15 9a3 3 0 1 1-6 0a3 3 0 1 1 6 0',cart:'M2 3h3l3 13h11l3-10H6M10 20h.2M18 20h.2',home:'M2 11L12 2l10 9h-3v10h-5v-7h-4v7H5V11Z',grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',news:'M5 4h16v16H5zM2 7v11q0 2 3 2M8 8h4v4H8zM15 8h3M15 12h3M8 16h10',star:'M12 2l3 6.5 7 1-5 5 1 7-6-3.5-6 3.5 1-7-5-5 7-1z',head:'M3 13V11a9 9 0 0 1 18 0v5q0 5-9 5M3 11h4v7H3zM17 11h4v7h-4z',filter:'M2 3h20l-8 10v7l-4 2v-9z',list:'M3 5h1m4 0h13M3 12h1m4 0h13M3 19h1m4 0h13'}
const icon=k=>'<i><svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="'+(['filter','home'].includes(k)?'currentColor':'none')+'"><path d="'+paths[k]+'"/></svg></i>'
all('[data-i]').forEach(e=>e.outerHTML=icon(e.dataset.i))
const key='mq-v1'
let db={fav:[],cart:[],orders:[],stars:{},name:'',view:'grid',recent:[],read:[]}
try{Object.assign(db,JSON.parse(localStorage.getItem(key)))}catch{}
const dlg=$('dialog'),panel=$('#panel'),search=$('#busca')
let mode='inicio',page=1,timer,shelf=0
const normal=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim()
const moeda=v=>(v/100).toLocaleString('pt-BR',{style:'currency',currency:'BRL'})
const books=livros.map(([hero,serie,n,h,path,centavos,img,pages,bytes,w,height],id)=>{
 const cat=h===1?'Ficção científica':h===4?'Terror':'Super-Heróis'
 const original=hero
 if(h===7)hero='Ms. Marvel'
 if(h===2)hero='América Chavez'
 if(h===7)serie='Carol Danvers (2006)'
 if(h===2)serie=serie.replaceAll('America','América').replace('Comics-','Comics —')
 const single=[85,105,9,95,40].includes(img)
 const title=({85:'Wolverine vs. Blade',105:'Blade: Nação Vampira',9:'Blade: Nightstalking',95:'Aliens: Aftermath',40:'Quem é América Chavez?',10:'Giant-Size Ms. Marvel'})[img]||hero+' · Cap. '+n
 const aliases=['Warlock infinito cósmico','xenomorfo aliens','miss america multiverso','beta ray bill thor asgard','vampiro caçador','x-men xmen mutante','capitã américa peggy carter','carol danvers capitã marvel ms marvel'][h]
 const collection=hero+' — '+serie
 const size=(bytes/1048576).toLocaleString('pt-BR',{maximumFractionDigits:1})+' MB'
 return {single,hero,serie,n,h,centavos,id,img,pages,w,height,cat,title,collection,size,
  query:normal([title,serie,original,aliases,'capítulo',n,'Marvel',cat].join(' ')).replace(/[^a-z0-9]+/g,' '),
  url:'https://github.com/Morjr7/MEUS-QUADRINHOS/blob/2b4a62476cb13262abe1979797ba69e82d96d3de/QUADRINHOS/MARVEL%20INDIVIDUAL/'+path.split('/').map(encodeURIComponent).join('/')+'?raw=true'}
})
const valid=x=>Number.isInteger(x)&&!!books[x]
for(const field of ['fav','recent','read','cart'])db[field]=Array.isArray(db[field])?[...new Set(db[field].filter(valid))]:[]
db.orders=Array.isArray(db.orders)?db.orders.filter(Array.isArray).map(ids=>ids.filter(valid)):[]
if(!db.stars||typeof db.stars!=='object')db.stars={}
if(!['list','grid'].includes(db.view))db.view='grid'
const seriesOf=b=>books.filter(x=>x.collection===b.collection).sort((x,y)=>x.n-y.n)
const total=()=>moeda(db.cart.reduce((v,id)=>v+books[id].centavos,0))
function notify(msg){clearTimeout(timer);$('output').textContent=msg;timer=setTimeout(()=>$('output').textContent='',2000)}
function save(){
 $('#badge').textContent=db.cart.length
 try{localStorage.setItem(key,JSON.stringify(db))}catch{notify('Dados salvos apenas nesta aba')}
}
const groups=[['Personagem','hero'],['Categoria','cat'],['Série','collection']]
const filters=[]
$('#opcoes').innerHTML=groups.map(([title,field],index)=>{
 const opts=[...new Set(books.map(b=>b[field]))]
 return '<details '+(index<2?'open':'')+'><summary>'+title+'</summary>'+opts.map(value=>{
  const n=filters.push({field,value})-1
  return '<label><input type="checkbox" value="'+n+'">'+value+'<small>'+books.filter(b=>b[field]===value).length+'</small></label>'
 }).join('')+'</details>'
}).join('')
// Seleção editorial, sem alegar volume de vendas.
const priority=[85,98,10,80,84,105,83,97,92,95,99,23,72,33,9,40,0]
const guides={
 85:'Logan e o caçador de vampiros Blade dividem esta edição. Uma escolha rápida para quem gosta de confrontos entre heróis e terror sobrenatural.',
 98:'Terror de ficção científica com os xenomorfos. Comece pelo primeiro capítulo de Alien e siga a numeração de 2021.',
 95:'Outra história do universo Alien, disponível como edição avulsa. A numeração é independente da série de 2021.',
 10:'Esta seleção reúne histórias de Carol Danvers como Ms. Marvel. A numeração segue os PDFs do acervo, incluindo especiais.',
 80:'Peggy Carter assume o escudo nesta realidade alternativa. A seleção acompanha a Capitã Carter em uma aventura de espionagem e ação.',
 84:'Uma fase de Cable ligada aos X-Men. Acompanhe o jovem mutante nesta sequência de 2020.',
 99:'O viajante do tempo dos X-Men em missões que cruzam diferentes épocas. O acervo traz duas faixas de numeração.',
 105:'Blade encara o lado político do mundo dos vampiros. História avulsa para leitores de terror e ação.',
 97:'Aventuras cósmicas de Adam Warlock em Renascimento. Consulte os números disponíveis antes de montar sua sequência.',
 92:'Bill Raio Beta, o guerreiro korbinita ligado a Thor, em uma jornada pelo lado cósmico de Asgard.',
 72:'A heroína que abre portais em forma de estrela assume o protagonismo. Comece por aqui para acompanhar sua fase de 2017.',
 83:'Uma investigação sobre o passado e a origem dos poderes de América Chavez.',
 40:'Uma apresentação curta de América Chavez para quem quer conhecer a personagem antes das séries mais longas.',
 9:'Uma edição de Blade para conhecer seu universo de caçadas noturnas e ameaças sobrenaturais.',
 0:'A segunda série de Blade no acervo reúne seis capítulos de ação sobrenatural.',
 33:'Uma sequência de doze capítulos do caçador de vampiros. Confira as capas e monte sua ordem de leitura.'
}
const featured=[...new Set([...priority.map(img=>books.find(b=>b.img===img).id),...books.map(b=>b.id)])]
function button(act,label,id='',cls=''){return '<button type="button" class="'+cls+'" data-act="'+act+'" data-id="'+id+'">'+label+'</button>'}
function picture(b,full=false,lazy=false){
 return '<img src="'+(full?'capas/':'mini/')+b.img+'.webp" width="'+b.w+'" height="'+b.height+'" alt="Capa de '+b.title+' — '+b.serie+'" decoding="async" '+(lazy?'loading="lazy"':'')+'>'
}
function buy(id){return button('buy',icon('cart')+(db.cart.includes(id)?'No carrinho':'Adicionar'),id,'red')}
function fav(id){
 const on=db.fav.includes(id)
 return '<button class="fav '+(on?'on':'')+'" data-id="'+id+'" data-act="fav" aria-label="Favoritar '+books[id].title+'" aria-pressed="'+on+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21 3 12C-3 4 7 0 12 6 17 0 27 4 21 12Z"/></svg></button>'
}
function card(id,idx){
 const b=books[id]
 return '<article>'+button('detail',picture(b,false,idx>=4)+(db.read.includes(id)?'<span class="stamp">✓ Lido</span>':''),id,'cover')+fav(id)+'<div class="info">'+button('detail',b.title,id,'title')+'<div class="sub">'+(b.single?'Edição avulsa':b.serie)+'</div><div class="meta">PDF &nbsp;·&nbsp; '+b.pages+' páginas'+(db.stars[id]&&Number.isInteger(db.stars[id])?' &nbsp; ★ '+db.stars[id]:'')+'</div><div class="actions"><strong>'+moeda(b.centavos)+'</strong>'+buy(id)+'</div></div></article>'
}
function render(){
 const isShelf=mode==='estante'
 $('main').classList.toggle('shelfMode',isShelf)
 all('.links a').forEach(a=>a.classList.toggle('active',a.hash==='#'+mode))
 if(isShelf){$('#badge').textContent=db.cart.length;showShelf();return}
 resumeStrip()
 const checks=all('#filters input:checked'),active=checks.map(c=>filters[c.value]),q=searchTerms(search.value)
 const pool=shelf===3?db.recent:shelf===4?db.read:featured
 const ids=pool.filter(id=>{
  const b=books[id]
  return (shelf!==1||(+b.n===1&&!b.single))&&(shelf!==2||b.single)&&(mode!=='favoritos'||db.fav.includes(id))&&groups.every(([,field])=>{
   const list=active.filter(f=>f.field===field)
   return !list.length||list.some(f=>b[field]===f.value)
  })&&matchesTerms(b,q)
 })
 const sort=$('#sort').selectedIndex
 if(sort)ids.sort((x,y)=>{
  const a=books[x],b=books[y]
  return sort===5?(db.stars[y]||0)-(db.stars[x]||0):sort===4?b.pages-a.pages:sort===3?a.n-b.n:(sort===1?1:-1)*(a.collection+' '+a.n).localeCompare(b.collection+' '+b.n,'pt',{numeric:true})
 })
 const max=Math.ceil(ids.length/12)
 page=Math.min(page,max||1)
 const slice=ids.slice(12*(page-1),12*page)
 $('#count').textContent=ids.length?'Exibindo '+(12*(page-1)+1)+'–'+(12*(page-1)+slice.length)+' de '+ids.length+(ids.length===1?' HQ':' HQs'):'Nenhuma HQ encontrada'
 $('#chips').innerHTML=checks.map(c=>button('uncheck',filters[c.value].value+' ×',c.value)).join('')
 const singleSeries=active.filter(f=>f.field==='collection')
 const root=singleSeries.length===1?books.find(x=>x.collection===singleSeries[0].value):null
 $('#series-info').innerHTML=root?seriesInfo(root):mode==='favoritos'&&db.fav.length&&!search.value&&!active.length?'<div class="favoritesTools">'+button('favcart','Adicionar todos os favoritos ('+db.fav.length+')','','secondary')+'</div>':''
 $('#discovery').hidden=mode==='favoritos'||!!root||mode==='series'
 all('#discovery button').forEach(e=>e.setAttribute('aria-pressed',+e.dataset.id===shelf&&(!search.value||!!shelf)))
 $('#sort').parentElement.hidden=mode==='series'
 $('#sort').parentElement.style.display=mode==='series'?'none':''
 $('.bar').classList.toggle('seriesbar',mode==='series')
 $('#count').setAttribute('role','status')
 const contextual=mode==='favoritos'?'Seus quadrinhos favoritos, salvos neste navegador.':mode==='series'?'Explore cada coleção e confira a ordem dos capítulos.':'Explore nosso catálogo de HQs e encontre sua próxima leitura!'
 $('.hero p').textContent=contextual
 $('#apply').textContent='Ver resultados ('+ids.length+')'
 $('#cards').className=db.view
 $('#cards').innerHTML=slice.map(card).join('')||'<div class="empty"><h3>'+(mode==='favoritos'&&!db.fav.length?'Use o coração na capa para guardar suas HQs.':shelf===3&&!db.recent.length?'Abra uma edição para começar seu histórico.':shelf===4&&!db.read.length?'Marque uma edição como lida para encontrá-la aqui.':'Tente outro título ou remova os filtros.')+'</h3>'+button('reset','Ver todo o catálogo','','red')+'</div>'
 $('#pages').innerHTML=max>1?Array.from({length:max},(_,i)=>button('page',i+1,i+1,page===i+1?'selected':'')).join(''):''
 all('.links a').forEach(a=>a.classList.toggle('active',a.hash==='#'+mode))
 all('.bar button').forEach(e=>e.classList.toggle('selected',e.dataset.act===db.view))
 if(mode==='series')renderSeries(ids)
 $('#badge').textContent=db.cart.length
 $('h1').textContent=mode==='favoritos'?'Favoritos':mode==='series'?'Séries':'Catálogo'
}
function clear(){shelf=0;$('#sort').selectedIndex=0;all('aside input').forEach(e=>e.checked=false);search.value='';page=1;render()}
function modal(title,html,style=''){
 if(style!=='localreader'&&session)endSession()
 dlg.className=style
 panel.innerHTML='<h2 id="dialog-title">'+title+'</h2>'+html
 if(!dlg.open)dlg.showModal()
 else $('.close').focus({preventScroll:true})
 dlg.scrollTop=0
}
function rating(id){return [1,2,3,4,5].map(n=>'<button aria-label="Dar nota '+n+'" data-act="rate" data-id="'+id+'" data-n="'+n+'" class="'+((db.stars[id]||0)>=n?'on':'')+'">★</button>').join('')}
const labelSeries=b=>b.single?b.title:b.h===7?'Ms. Marvel (2006)':b.serie.startsWith(b.hero)?b.serie:b.hero+' · '+b.serie
function gaps(series){
 const missing=[]
 for(let i=1;i<series.length;i++){
  const last=Number(series[i-1].n),next=Number(series[i].n)
  if(next>last+1)missing.push('A numeração passa de '+series[i-1].n+' para '+series[i].n+'.')
 }
 return missing.join(' ')
}
function renderSeries(ids){
 const groups=[...new Map(ids.map(id=>[books[id].collection,seriesOf(books[id])[0]])).values()]
 $('#series-info').innerHTML=''
 $('#count').textContent=groups.length+' de 16 séries e avulsas'
 $('#pages').innerHTML=''
 if(!groups.length)return
 $('#cards').innerHTML=groups.map((b,i)=>{
  const series=seriesOf(b)
  return '<article>'+button('series',picture(b,false,i>=4),b.id,'cover')+'<div class="info">'+button('series',labelSeries(b),b.id,'title')+'<div class="meta">'+(b.single?'Edição avulsa':series.length+' edições')+' · '+series.reduce((a,x)=>a+x.pages,0)+' páginas</div>'+button('series','Explorar →',b.id,'secondary')+'</div></article>'
 }).join('')
}
function seriesInfo(b){
 const series=seriesOf(b),first=series[0],pending=series.filter(x=>!db.cart.includes(x.id))
 return '<div class="collection"><h2>'+labelSeries(first)+'</h2><p>'+guides[first.img]+'</p>'+(gaps(series)?'<p class="warning">'+gaps(series)+'</p>':'')+'<div class="sequence">'+series.map(x=>button('detail',(db.read.includes(x.id)?'✓ ':'')+x.n,x.id)).join('')+'</div><div class="tools"><small>'+(b.single?'Edição avulsa':series.length+' edições disponíveis · '+series.filter(x=>db.read.includes(x.id)).length+' lidas')+'</small>'+(pending.length?button('bundle','Adicionar '+pending.length+' · '+moeda(pending.reduce((v,x)=>v+x.centavos,0)),b.id,'red'):button('cart','Ver carrinho','','red'))+'</div></div>'
}
function detail(id){
 const b=books[id],series=seriesOf(b),i=series.indexOf(b),first=series[0]
 const prev=series[i-1],next=series[i+1]
 db.recent=[id,...db.recent.filter(v=>v!==id)].slice(0,24);save()
 if (location.hash!=='#hq-'+id){
  const method=location.hash.startsWith('#hq-')?'replaceState':'pushState'
  history[method]({detail:true},'','#hq-'+id)
 }
 document.title=b.title+' | Meus Quadrinhos'
 const heading=b.single?b.serie:b.serie.match(/^\d{4}$/)?'Série de '+b.serie:b.serie
 const step=(x,dir)=>x?'<button data-act="detail" data-id="'+x.id+'" data-step="'+dir+'">'+(dir==='prev'?'← ':'')+'Cap. '+x.n+(dir==='next'?' →':'')+'</button>':''
 const affected={16:19,19:7}[b.img]
 const quality=affected?'<p class="warning">A página '+affected+' tem falhas na imagem original. O leitor da estante consegue exibi-la, mas podem aparecer linhas coloridas.</p>':''
 modal(b.title,'<div class="detail"><div>'+button('zoom',picture(b)+'<span>＋ Ampliar capa</span>',id,'art')+button('preview',icon('books')+' Ler amostra',id,'secondary preview')+(localShelf.has(b.img)?button('openpdf','Ler meu PDF · pág. '+savedPage(b),id,'red preview'): '')+'</div><div><h3>'+heading+'</h3><p class="desc">'+guides[first.img]+'</p><dl><dt>Editora</dt><dd>Marvel</dd><dt>Gênero</dt><dd>'+b.cat+'</dd><dt>PDF digital</dt><dd>'+b.pages+' páginas</dd><dt>Tamanho</dt><dd>'+b.size+'</dd></dl>'+quality+'<div class="readtools"><div><small>Minha avaliação</small><div class="rating">'+rating(id)+'</div></div>'+button('read',db.read.includes(id)?'✓ Já li':'Marcar como lido',id,'mark')+'</div><div class="actions"><strong>'+moeda(b.centavos)+'</strong>'+buy(id)+fav(id)+'</div><div class="tools">'+(b.single?'':button('series','Ver série ('+series.length+')',id,'secondary'))+button('share','Copiar link',id,'secondary')+'</div></div></div>'+(series.length>1?'<div class="chapters">'+step(prev,'prev')+'<span>'+Math.max(1,i+1)+' de '+series.length+' no catálogo</span>'+step(next,'next')+'</div>':'')+(gaps(series)?'<p class="warning">'+gaps(series)+'</p>':'')+recommendations(b),'product')
}
function reader(id){
 const b=books[id],num=[6,11,40,54,64,72,75,77,83,89,99,106].includes(b.img)?7:5
 modal('Amostra · '+b.title,'<div class="readbar">'+button('detail','← Edição',id)+'<span>Pág. '+num+' de '+b.pages+'</span>'+button('magnify','Ampliar')+'</div><div class="sample"><img alt="Página de amostra de '+b.title+'" src="previas/'+b.img+'.webp"></div>','reader')
}
function downloadOrder(){
 const lines=db.cart.map(i=>books[i].collection+' · Cap. '+books[i].n+' — '+moeda(books[i].centavos))
 const file=new Blob(['Meus Quadrinhos — Lista de interesse\n\n'+lines.join('\n')+'\n\nTotal: '+total()+'\nNenhum pagamento realizado.'],{type:'text/plain;charset=utf-8'})
 const url=URL.createObjectURL(file),link=document.createElement('a')
 link.href=url;link.download='meus-quadrinhos-lista.txt';link.click();setTimeout(()=>URL.revokeObjectURL(url),5000)
}
function row(id,type){
 const b=books[id]
 return '<div class="row">'+picture(b)+'<span>'+b.title+'<small>'+b.serie+'</small><small>'+(type==='library'?'Pedido anterior':moeda(b.centavos))+'</small></span>'+(type==='cart'?'<div class="rowbuttons">'+button('later','Guardar para depois',id)+button('remove','Remover',id)+'</div>':type==='library'?'<a target="_blank" rel="noopener" href="'+b.url+'">Abrir PDF ↗</a>':button('detail','Ver HQ',id))+'</div>'
}
function cart(check=false){
 const transfer='<div class="transfer">'+(db.cart.length?button('savecart','Salvar carrinho'):'')+button('restorecart','Recuperar carrinho')+'</div>'
 const empty='<p>Seu carrinho está vazio.</p>'+button('close','Voltar ao catálogo','','red')
 const review='<p>Pagamento online indisponível. Você pode guardar ou baixar a lista. Nenhuma cobrança foi feita.</p><div class="tools">'+button('copy','Copiar pedido','','red')+button('download','Baixar lista','','secondary')+button('cart','Voltar','','secondary')+'</div>'
 const actions='<div class="tools">'+button('close','Continuar escolhendo','','secondary')+button('checkout','Revisar pedido','','red')+'</div>'+(db.cart.length>1?button('emptycart','Limpar carrinho','','subtle'):'')
 const items=db.cart.map(id=>row(id,'cart')).join('')+'<div class="sum"><span>Total ('+db.cart.length+')</span><strong>'+total()+'</strong></div>'
 modal(check?'Revisar pedido':'Carrinho',(db.cart.length?items+(check?review:actions):empty)+transfer)
}
function profile(){
 modal('Meu perfil','<p>Seu perfil fica salvo neste navegador.</p><form><label>Nome<input required maxlength="48" placeholder="Seu nome"></label><button class="red">Salvar perfil</button></form><div class="stats"><span>'+db.fav.length+' favoritos</span><span>'+db.read.length+' lidos</span><span>'+db.read.reduce((n,i)=>n+books[i].pages,0)+' páginas lidas</span></div><h3>Minha biblioteca</h3>'+([...new Set(db.orders.flat())].map(id=>row(id,'library')).join('')||'<p>Nenhum pedido concluído.</p>')+'<h3>Vistos recentemente</h3>'+(db.recent.slice(0,6).map(id=>row(id,'recent')).join('')||'<p>Abra uma HQ para ver os detalhes.</p>')+db.orders.map((o,i)=>button('order','Pedido #'+(i+1)+' · '+o.length+' HQ(s)',i,'secondary')).reverse().join(''))
 $('form input').value=db.name
 $('form').onsubmit=e=>{e.preventDefault();db.name=$('form input').value.trim();save();dlg.close();notify('Perfil salvo')}
}
async function copy(value,el){
 try{await navigator.clipboard.writeText(value);el.textContent='Copiado!'}catch{const field=document.createElement('textarea');field.value=value;panel.append(field);field.select()}
}
function route(){
 const next=location.hash.slice(1)||'inicio';closeFilters()
 document.title='Meus Quadrinhos • Catálogo de HQs digitais'
 if(dlg.open&&next===mode&&next!=='noticias'&&next!=='contato'){dlg.close();return}
 if(/^hq-[0-9]+$/.test(next)&&books[+next.slice(3)]){render();detail(+next.slice(3));return}
 if(history.state?.series!==undefined&&books[history.state.series]){openSeries(history.state.series,true);return}
 mode=['inicio','estante','favoritos','series','noticias','contato','catalogo'].includes(next)?next:'inicio'
 if(session)endSession()
 if(dlg.open)dlg.close()
 clear()
 if(mode==='noticias')modal('Notícias','<h3>O acervo Marvel em 16 séries</h3><p>Chegaram 109 quadrinhos digitais com 2.818 páginas. Explore as capas ampliadas e navegue entre capítulos da mesma série.</p>'+['Cable','Blade','Ms. Marvel'].map(h=>button('news',h,books.find(b=>b.hero===h).id,'secondary')).join(''))
 if(mode==='contato')modal('Contato','<p>Envie sugestões ou informe um erro pelo GitHub. A mensagem será pública. Evite dados pessoais e informações de pagamento.</p><a class="red" href="https://github.com/Morjr7/MEUS-QUADRINHOS/issues/new" target="_blank" rel="noopener">Abrir atendimento no GitHub ↗</a>')
 if(mode==='inicio'||mode==='estante'||mode==='favoritos'||mode==='series')scrollTo(0,0)
}
dlg.onclose=()=>{
 if(dlg.open)return
 document.title='Meus Quadrinhos • Catálogo de HQs digitais'
 if(['contato','noticias'].includes(mode)){mode='catalogo';history.replaceState(null,'','#catalogo')}
 if(location.hash.startsWith('#hq-')){
  const active=all('#filters input:checked').map(c=>filters[c.value]).filter(f=>f.field==='collection')
  const b=active.length===1&&books.find(v=>v.collection===active[0].value)
  history.replaceState(b?{series:b.id}:null,'','#'+mode)
 }
 if(shelf===3)render()
}
dlg.onclick=e=>{if(e.target!==dlg)return;let r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close()}
// Voltar ao topo deve preservar a rota, a página e os filtros do catálogo.
$('footer a[href="#topo"]').addEventListener('click',e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
 e.preventDefault()
 $('.logo').focus({preventScroll:true})
 window.scrollTo(0,0)
})
window.onhashchange=route
window.addEventListener('popstate',e=>{if(e.state?.series!==undefined&&location.hash==='#catalogo')openSeries(e.state.series,true)})
all('nav a,.logo').forEach(a=>a.addEventListener('click',()=>{if(a.hash===location.hash){history.replaceState(null,'',a.hash);route()}}))
$('#opcoes').onchange=$('#sort').onchange=()=>{page=1;render()}
search.oninput=()=>{
 if(mode!=='inicio'||history.state?.series!==undefined){mode='catalogo';history.replaceState(null,'','#catalogo')}
 if(search.value.trim()){all('aside input').forEach(c=>c.checked=false);closeFilters()}
 shelf=0;page=1;render()
}
search.onkeydown=e=>{if(e.key==='Enter'){hideResults();search.blur();closeFilters();$('#catalogo').scrollIntoView()}}
document.addEventListener('keydown',e=>{if(dlg.open&&['ArrowLeft','ArrowRight'].includes(e.key)&&dlg.classList.contains('product')){const target=$(e.key==='ArrowLeft'?'[data-step=prev]':'[data-step=next]');if(target)target.click()}if(e.key==='/'&&!dlg.open&&document.activeElement!==search){e.preventDefault();search.focus()}})
function closeFilters(){
 $('#filters').classList.remove('show')
 $('#toggle').setAttribute('aria-expanded','false')
}
function openSeries(id,restore=false){
 if(dlg.open)dlg.close()
 closeFilters()
 mode='catalogo'
 if(!restore)history[location.hash.startsWith('#hq-')?'replaceState':'pushState']({series:id},'','#catalogo')
 clear()
 all('aside input')[filters.findIndex(f=>f.field==='collection'&&f.value===books[id].collection)].checked=true
 $('#sort').selectedIndex=3;render();$('#catalogo').scrollIntoView()
}
function catalog(){
 closeFilters()
 dlg.close();mode='catalogo';history.replaceState(null,'','#catalogo');clear()
 $('#catalogo').scrollIntoView()
}
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-act]')
 if(!el)return
 const id=+el.dataset.id,b=books[id],act=el.dataset.act
 switch(act){
 case 'close':dlg.close();break
 case 'toggle':el.setAttribute('aria-expanded',$('#filters').classList.toggle('show'));if($('#filters').classList.contains('show'))$('#filters').scrollIntoView();break
 case 'clear':if(history.state?.series!==undefined)history.replaceState(null,'','#catalogo');clear();break
 case 'apply':closeFilters();$('#catalogo').scrollIntoView();break
 case 'shelf':shelf=id;page=1;if(!id)clear();else render();break
 case 'preview':reader(id);break
 case 'magnify':$('.sample').classList.toggle('wide');el.textContent=$('.sample').classList.contains('wide')?'Ajustar à tela':'Ampliar';break
 case 'read':db.read=db.read.includes(id)?db.read.filter(i=>i!==id):[id,...db.read];save();render();el.textContent=db.read.includes(id)?'✓ Já li':'Marcar como lido';el.setAttribute('aria-pressed',db.read.includes(id));break
 case 'bundle':db.cart=[...new Set([...db.cart,...seriesOf(b).map(x=>x.id)])];save();render();cart();break
 case 'emptycart':modal('Limpar carrinho?','<p>Remover os '+db.cart.length+' itens do carrinho?</p><div class="tools">'+button('cart','Cancelar','','secondary')+button('confirmempty','Remover itens','','red')+'</div>');break
 case 'confirmempty':db.cart=[];save();render();cart();break
 case 'download':downloadOrder();break
 case 'uncheck':if(history.state?.series!==undefined)history.replaceState(null,'','#catalogo');all('aside input')[id].checked=false;page=1;render();break
 case 'reset':catalog();break
 case 'grid':case 'list':db.view=act;save();render();break
 case 'page':page=id;render();$('#catalogo').scrollIntoView();break
 case 'detail':detail(id);break
 case 'zoom':modal(b.title,picture(b,true)+button('detail','Voltar à edição',id,'secondary'),'zoom');break
 case 'share':copy(location.href.split('#')[0]+'#hq-'+id,el);break
 case 'series':openSeries(id);break
 case 'fav':db.fav=db.fav.includes(id)?db.fav.filter(x=>x!==id):db.fav.concat(id);save();render();if(dlg.open)el.outerHTML=fav(id);else notify(db.fav.includes(id)?'Adicionado aos favoritos':'Removido dos favoritos');break
 case 'rate':db.stars[id]=db.stars[id]===+el.dataset.n?0:+el.dataset.n;save();render();$('.rating').innerHTML=rating(id);break
 case 'perfil':profile();break
 case 'buy':if(!db.cart.includes(id))db.cart.push(id);save();render();cart();break
 case 'cart':cart();break
 case 'remove':db.cart=db.cart.filter(x=>x!==id);save();render();cart();break
 case 'checkout':cart(true);break
 case 'copy':copy(db.cart.map(i=>books[i].collection+' · Cap. '+books[i].n+' — '+moeda(books[i].centavos)).join('\n')+'\nTotal: '+total(),el);break
 case 'order':modal('Pedido #'+(id+1),db.orders[id].map(x=>row(x,'library')).join('')+button('perfil','Voltar'));break
 case 'news':catalog();search.value=b.hero;render();break
 case 'privacy':modal('Privacidade','<p>Os PDFs que você associa à estante, os marcadores de página, perfil, favoritos, histórico, avaliações e carrinho ficam neste navegador. A loja não envia seus PDFs ao servidor. Eles não são sincronizados entre dispositivos.</p><p>Ao limpar os dados deste site no navegador você também apaga a biblioteca local. O atendimento abre o GitHub, que tem sua própria política de privacidade.</p>');break
 case 'help':modal('Dúvidas frequentes','<details open><summary>O que inclui cada item?</summary><p>Um capítulo digital em PDF por R$ 1,50. Selecione a capa para consultar a série, as páginas e o tamanho do arquivo. A numeração acompanha os arquivos do acervo e pode diferir da edição impressa.</p></details><details><summary>Como usar minha estante?</summary><p>Em Estante, selecione Associar PDFs e escolha um ou mais arquivos originais do catálogo que você já possua. Os arquivos reconhecidos ficam no navegador e a página é salva automaticamente. Mantenha uma cópia dos originais.</p></details><details><summary>Como recuperar o carrinho?</summary><p>No carrinho, use Salvar carrinho. Guarde o arquivo JSON e abra em Recuperar carrinho. Confira a lista antes de adicionar. O arquivo não inclui seus PDFs nem seus dados pessoais.</p></details><details><summary>Como posso ler uma amostra?</summary><p>Abra a HQ e toque em Ler amostra. Use Ampliar para visualizar os quadros. Nas séries, consulte a sequência de capítulos disponíveis.</p></details><details><summary>Como vejo a capa maior?</summary><p>Abra uma edição e use “Ampliar capa”. A imagem tem 1.920 pixels de altura.</p></details><details><summary>Posso comprar agora?</summary><p>O pagamento ainda não está ativo. Você pode montar o carrinho, conferir o total e copiar a lista do pedido.</p></details><details><summary>Onde ficam meus favoritos?</summary><p>Toque no coração da edição e abra Favoritos neste navegador.</p></details>');break
 }
})
window.addEventListener('DOMContentLoaded',()=>{
 route()
 loadShelf()
})
