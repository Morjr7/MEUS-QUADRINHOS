const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const paths={search:'M20 20l-5-5 M17 10A7 7 0 1 1 3 10A7 7 0 1 1 17 10',user:'M21 12a9 9 0 1 1-18 0a9 9 0 1 1 18 0 M6 18q6-8 12 0M15 9a3 3 0 1 1-6 0a3 3 0 1 1 6 0',cart:'M2 3h3l3 13h11l3-10H6M10 20h.2M18 20h.2',home:'M2 11L12 2l10 9h-3v10h-5v-7h-4v7H5V11Z',grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',news:'M5 4h16v16H5zM2 7v11q0 2 3 2M8 8h4v4H8zM15 8h3M15 12h3M8 16h10',star:'M12 2l3 6.5 7 1-5 5 1 7-6-3.5-6 3.5 1-7-5-5 7-1z',head:'M3 13V11a9 9 0 0 1 18 0v5q0 5-9 5M3 11h4v7H3zM17 11h4v7h-4z',filter:'M2 3h20l-8 10v7l-4 2v-9z',list:'M3 5h1m4 0h13M3 12h1m4 0h13M3 19h1m4 0h13'}
const icon=k=>'<i><svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="'+(['filter','home'].includes(k)?'currentColor':'none')+'"><path d="'+paths[k]+'"/></svg></i>'
all('[data-i]').forEach(e=>e.outerHTML=icon(e.dataset.i))
const key='mq-v1'
let db={fav:[],cart:[],orders:[],stars:{},name:'',view:'grid',recent:[]}
try{Object.assign(db,JSON.parse(localStorage.getItem(key)))}catch{}
const dlg=$('dialog'),panel=$('#panel'),search=$('#busca')
let mode='inicio',page=1,timer
const normal=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim()
const moeda=v=>(v/100).toLocaleString('pt-BR',{style:'currency',currency:'BRL'})
const books=livros.map(([hero,serie,n,h,path,centavos,img,pages,bytes,w,height],id)=>{
 const cat=h===1?'Ficção científica':h===4?'Terror':'Super-Heróis'
 const title=hero+' · Cap. '+n
 const collection=hero+' — '+serie
 const size=(bytes/1048576).toLocaleString('pt-BR',{maximumFractionDigits:1})+' MB'
 return {hero,serie,n,h,centavos,id,img,pages,w,height,cat,title,collection,size,
  query:normal(title+' '+serie+' capítulo '+n+' Marvel '+cat),
  url:'https://github.com/Morjr7/MEUS-QUADRINHOS/blob/2b4a62476cb13262abe1979797ba69e82d96d3de/QUADRINHOS/MARVEL%20INDIVIDUAL/'+path.split('/').map(encodeURIComponent).join('/')+'?raw=true'}
})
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
const priority=[80,85,97,99,98,83,92,10,105,84,72,95]
const featured=[...new Set([...priority.map(img=>books.find(b=>b.img===img).id),...books.map(b=>b.id)])]
function button(act,label,id='',cls=''){return '<button type="button" class="'+cls+'" data-act="'+act+'" data-id="'+id+'">'+label+'</button>'}
function picture(b,full=false,lazy=false){
 return '<img src="'+(full?'capas/':'mini/')+b.img+'.webp" width="'+b.w+'" height="'+b.height+'" alt="Capa de '+b.title+' — '+b.serie+'" decoding="async" '+(lazy?'loading="lazy"':'')+'>'
}
function buy(id){return button('buy',icon('cart')+(db.cart.includes(id)?'No carrinho':'Comprar'),id,'red')}
function fav(id){
 const on=db.fav.includes(id)
 return '<button class="fav '+(on?'on':'')+'" data-id="'+id+'" data-act="fav" aria-label="Favoritar '+books[id].title+'" aria-pressed="'+on+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21 3 12C-3 4 7 0 12 6 17 0 27 4 21 12Z"/></svg></button>'
}
function card(id,idx){
 const b=books[id]
 return '<article>'+button('detail',picture(b,false,idx>=4),id,'cover')+fav(id)+'<div class="info">'+button('detail',b.title,id,'title')+'<div class="sub">'+b.serie+'</div><div class="meta">PDF &nbsp;·&nbsp; '+b.pages+' páginas'+(db.stars[id]?' &nbsp; ★ '+db.stars[id]:'')+'</div><div class="actions"><strong>'+moeda(b.centavos)+'</strong>'+buy(id)+'</div></div></article>'
}
function render(){
 const checks=all('#filters input:checked'),active=checks.map(c=>filters[c.value]),q=normal(search.value).split(/\s+/)
 const ids=featured.filter(id=>{
  const b=books[id]
  return(mode!=='favoritos'||db.fav.includes(id))&&groups.every(([,field])=>{
   const list=active.filter(f=>f.field===field)
   return !list.length||list.some(f=>b[field]===f.value)
  })&&q.every(t=>b.query.includes(t))
 })
 const sort=$('#sort').selectedIndex
 if(sort)ids.sort((x,y)=>{
  const a=books[x],b=books[y]
  return sort===5?(db.stars[y]||0)-(db.stars[x]||0):sort===4?b.pages-a.pages:sort===3?a.n-b.n:(sort===1?1:-1)*(a.collection+' '+a.n).localeCompare(b.collection+' '+b.n,'pt',{numeric:true})
 })
 const max=Math.ceil(ids.length/12)
 page=Math.min(page,max||1)
 const slice=ids.slice(12*(page-1),12*page)
 $('#count').textContent=ids.length?'Exibindo '+(12*(page-1)+1)+'–'+(12*(page-1)+slice.length)+' de '+ids.length+' HQs':'Nenhuma HQ encontrada'
 $('#chips').innerHTML=checks.map(c=>button('uncheck',filters[c.value].value+' ×',c.value)).join('')
 $('#cards').className=db.view
 $('#cards').innerHTML=slice.map(card).join('')||'<div class="empty"><h3>'+(mode==='favoritos'&&!db.fav.length?'Use o coração na capa para guardar suas HQs.':'Tente outro título ou remova os filtros.')+'</h3>'+button('reset','Ver todo o catálogo','','red')+'</div>'
 $('#pages').innerHTML=max>1?Array.from({length:max},(_,i)=>button('page',i+1,i+1,page===i+1?'selected':'')).join(''):''
 all('.links a').forEach(a=>a.classList.toggle('active',a.hash==='#'+mode))
 all('.bar button').forEach(e=>e.classList.toggle('selected',e.dataset.act===db.view))
 $('#badge').textContent=db.cart.length
 $('h1').textContent=mode==='favoritos'?'Favoritos':'Catálogo'
}
function clear(){$('#sort').selectedIndex=0;all('aside input').forEach(e=>e.checked=false);search.value='';page=1;render()}
function modal(title,html,style=''){
 dlg.className=style
 panel.innerHTML='<h2 id="dialog-title">'+title+'</h2>'+html
 if(!dlg.open)dlg.showModal()
 dlg.scrollTop=0
}
function rating(id){return [1,2,3,4,5].map(n=>'<button aria-label="Dar nota '+n+'" data-act="rate" data-id="'+id+'" data-n="'+n+'" class="'+((db.stars[id]||0)>=n?'on':'')+'">★</button>').join('')}
function detail(id){
 const b=books[id],series=books.filter(x=>x.collection===b.collection).sort((x,y)=>x.n-y.n),i=series.indexOf(b)
 db.recent=[id,...db.recent.filter(v=>v!==id)].slice(0,6);save()
 modal(b.title,'<div class="detail">'+button('zoom',picture(b)+'<span>＋ Ampliar capa</span>',id,'art')+'<div><h3>'+b.serie+'</h3><p>Marvel · '+b.cat+'</p><dl><dt>Formato</dt><dd>PDF digital</dd><dt>Páginas</dt><dd>'+b.pages+'</dd><dt>Tamanho</dt><dd>'+b.size+'</dd><dt>Capítulo</dt><dd>'+b.n+'</dd></dl><small>Minha avaliação</small><div class="rating">'+rating(id)+'</div><div class="actions"><strong>'+moeda(b.centavos)+'</strong>'+buy(id)+fav(id)+'</div><div class="tools">'+button('series','Ver série ('+series.length+')',id,'secondary')+button('share','Copiar link',id,'secondary')+'</div></div></div><div class="tools">'+(i>0?button('detail','← Cap. '+series[i-1].n,series[i-1].id):'')+(i<series.length-1?button('detail','Cap. '+series[i+1].n+' →',series[i+1].id):'')+'</div>','product')
}
function row(id,type){
 const b=books[id]
 return '<div class="row">'+picture(b)+'<span>'+b.title+'<small>'+b.serie+'</small><small>'+(type==='library'?'Pedido anterior':moeda(b.centavos))+'</small></span>'+(type==='cart'?button('remove','Remover',id):type==='library'?'<a target="_blank" rel="noopener" href="'+b.url+'">Abrir PDF ↗</a>':button('detail','Ver HQ',id))+'</div>'
}
function cart(check=false){
 modal(check?'Revisar pedido':'Carrinho',db.cart.length?db.cart.map(id=>row(id,'cart')).join('')+'<div class="sum"><span>Total ('+db.cart.length+')</span><strong>'+total()+'</strong></div>'+(check?'<p>Pagamento online indisponível. Seus quadrinhos ficam salvos no carrinho neste navegador. Nenhuma cobrança foi feita.</p><div class="tools">'+button('copy','Copiar pedido','','red')+button('cart','Voltar','','secondary')+'</div>':'<div class="tools">'+button('close','Continuar escolhendo','','secondary')+button('checkout','Revisar pedido','','red')+'</div>'):'<p>Seu carrinho está vazio.</p>'+button('close','Voltar ao catálogo','','red'))
}
function profile(){
 modal('Minha conta','<p>Seu perfil fica salvo neste navegador.</p><form><label>Nome<input required maxlength="48" placeholder="Seu nome"></label><button class="red">Salvar perfil</button></form><h3>Minha biblioteca</h3>'+([...new Set(db.orders.flat())].map(id=>row(id,'library')).join('')||'<p>Nenhum pedido concluído.</p>')+'<h3>Vistos recentemente</h3>'+(db.recent.map(id=>row(id,'recent')).join('')||'<p>Abra uma HQ para ver os detalhes.</p>')+db.orders.map((o,i)=>button('order','Pedido #'+(i+1)+' · '+o.length+' HQ(s)',i,'secondary')).reverse().join(''))
 $('form input').value=db.name
 $('form').onsubmit=e=>{e.preventDefault();db.name=$('form input').value.trim();save();dlg.close();notify('Perfil salvo')}
}
async function copy(value,el){
 try{await navigator.clipboard.writeText(value);el.textContent='Copiado!'}catch{const field=document.createElement('textarea');field.value=value;panel.append(field);field.select()}
}
function route(){
 const next=location.hash.slice(1)||'inicio'
 if(/^hq-[0-9]+$/.test(next)&&books[+next.slice(3)]){render();detail(+next.slice(3));return}
 mode=next
 if(dlg.open)dlg.close()
 clear()
 if(mode==='noticias')modal('Notícias','<h3>O acervo Marvel em 16 séries</h3><p>Chegaram 109 quadrinhos digitais com 2.818 páginas. Explore as capas ampliadas e navegue entre capítulos da mesma série.</p>'+['Cable','Blade','Capitã Marvel'].map(h=>button('news',h,books.find(b=>b.hero===h).id,'secondary')).join(''))
 if(mode==='contato')modal('Contato','<p>Envie sugestões ou informe um erro pelo GitHub. A mensagem será pública. Evite dados pessoais e informações de pagamento.</p><a class="red" href="https://github.com/Morjr7/MEUS-QUADRINHOS/issues/new" target="_blank" rel="noopener">Abrir atendimento no GitHub ↗</a>')
 if(mode==='inicio'||mode==='favoritos')scrollTo(0,0)
}
dlg.onclose=()=>{if(!dlg.open&&(['contato','noticias'].includes(mode)||location.hash.startsWith('#hq-'))){history.replaceState(null,'','#catalogo');mode='catalogo';render()}}
dlg.onclick=e=>{if(e.target!==dlg)return;let r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close()}
window.onhashchange=route
search.oninput=$('#opcoes').onchange=$('#sort').onchange=()=>{page=1;render()}
document.addEventListener('keydown',e=>{if(e.key==='/'&&!dlg.open&&document.activeElement!==search){e.preventDefault();search.focus()}})
function catalog(){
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
 case 'clear':clear();break
 case 'uncheck':all('aside input')[id].checked=false;page=1;render();break
 case 'reset':catalog();break
 case 'grid':case 'list':db.view=act;save();render();break
 case 'page':page=id;render();$('#catalogo').scrollIntoView();break
 case 'detail':detail(id);break
 case 'zoom':modal(b.title,picture(b,true)+button('detail','Voltar à edição',id,'secondary'),'zoom');break
 case 'share':copy(location.href.split('#')[0]+'#hq-'+id,el);break
 case 'series':catalog();all('aside input')[filters.findIndex(f=>f.field==='collection'&&f.value===b.collection)].checked=true;$('#sort').selectedIndex=3;render();break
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
 case 'privacy':modal('Privacidade','<p>O nome do perfil, favoritos, histórico, avaliações e carrinho ficam armazenados neste navegador. Eles não são sincronizados entre dispositivos.</p><p>Ao limpar os dados deste site no navegador você também apaga a biblioteca local. O atendimento abre o GitHub, que tem sua própria política de privacidade.</p>');break
 case 'help':modal('Dúvidas frequentes','<details open><summary>O que inclui cada item?</summary><p>Um capítulo digital em PDF por R$ 1,50. Selecione a capa para ver a série, o número de páginas e o tamanho do arquivo.</p></details><details><summary>Como vejo a capa maior?</summary><p>Abra uma edição e use “Ampliar capa”. A imagem tem 1.920 pixels de altura.</p></details><details><summary>Posso comprar agora?</summary><p>O pagamento ainda não está ativo. Você pode montar o carrinho, conferir o total e copiar a lista do pedido.</p></details><details><summary>Onde ficam meus favoritos?</summary><p>Toque no coração da edição e abra Favoritos neste navegador.</p></details>');break
 }
})
route()
