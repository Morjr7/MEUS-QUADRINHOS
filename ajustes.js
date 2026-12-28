// A lista de reserva inclui apenas IDs de capas. Preços e nomes vêm sempre do catálogo.
function exportCart(){
 const data={loja:'meus-quadrinhos',versao:1,edicoes:db.cart.map(i=>books[i].img)}
 const link=document.createElement('a')
 const url=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}))
 link.download='meu-carrinho.json';link.href=url;link.click();setTimeout(()=>URL.revokeObjectURL(url),5000)
}
function cartSelection(text){
 const data=JSON.parse(text)
 if(data?.loja!=='meus-quadrinhos'||data.versao!==1||!Array.isArray(data.edicoes)||!data.edicoes.length||data.edicoes.length>books.length||data.edicoes.some(v=>!Number.isInteger(v)||!imgBook.has(v)))throw Error('Formato incorreto')
 return [...new Set(data.edicoes.map(v=>imgBook.get(v).id))]
}
let pendingCart=[]
$('#cartInput').onchange=async e=>{
 const file=e.target.files[0]
 if(!file)return
 try{
  if(file.size>8192)throw Error()
  const selection=cartSelection(await file.text())
  pendingCart=selection.filter(i=>!db.cart.includes(i))
  const newTotal=moeda([...db.cart,...pendingCart].reduce((sum,id)=>sum+books[id].centavos,0))
  modal('Recuperar carrinho','<p>'+pendingCart.length+' novas edições. Os itens que já estão no carrinho serão mantidos.</p>'+pendingCart.map(id=>row(id,'recent')).join('')+'<div class="sum">Novo total <strong>'+newTotal+'</strong></div><div class="tools">'+button('cart','Voltar','','secondary')+(pendingCart.length?button('mergecart','Adicionar ao carrinho','','red'):'')+'</div>')
 }catch{modal('Arquivo inválido','<p>Escolha o arquivo meu-carrinho.json gerado pela loja.</p>'+button('cart','Voltar ao carrinho','','red'))}
}
function recommendations(b){
 const choices=featured.map(i=>books[i]).filter(x=>x.id!==b.id&&x.collection!==b.collection&&!db.read.includes(x.id)&&!db.cart.includes(x.id)&&(+x.n===1||x.single))
 const score=x=>Number(x.hero===b.hero)*8+Number(x.cat===b.cat)*4+Number(x.single===b.single)*2+Number(db.fav.includes(x.id))
 const picks=choices.sort((x,y)=>score(y)-score(x)).slice(0,3)
 if(!picks.length)return ''
 return '<div class="related"><h3>Outras leituras</h3><div>'+picks.map(x=>button('detail',picture(x,false,true)+'<span>'+x.title+'</span>',x.id)).join('')+'</div></div>'
}
function saveForLater(id){
 if(!db.fav.includes(id))db.fav.push(id)
 db.cart=db.cart.filter(i=>i!==id);save();render();cart()
 const msg=document.createElement('p')
 msg.textContent='Salvo nos favoritos. Você pode adicionar a edição de novo quando quiser.'
 panel.querySelector('h2').after(msg)
}
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-act]')
 if(!el)return
 switch(el.dataset.act){
  case 'savecart':exportCart();break
  case 'restorecart':$('#cartInput').value='';$('#cartInput').click();break
  case 'mergecart':db.cart=[...new Set([...db.cart,...pendingCart])];pendingCart=[];save();render();cart();break
  case 'later':saveForLater(+el.dataset.id);break
  case 'favcart':db.cart=[...new Set([...db.cart,...db.fav])];save();render();cart();break
 }
})

const suggestions=$('#suggestions')
let focusIndex=-1
function hideResults(){
 suggestions.hidden=true;focusIndex=-1
 search.setAttribute('aria-expanded','false')
 search.removeAttribute('aria-activedescendant')
}
function searchTerms(query){
 return normal(query).replace(/capita\s+marvel/g,'carol danvers').replace(/ms\.?\s+marvel/g,'carol danvers').replace(/x[ -]?men/g,'xmen').replace(/\bvol(?:ume)?\.?\s*#?\s*0*(\d+)/g,' volume$1 ').replace(/\b(?:capitulo|cap|edicao|numero)\.?\s*#?\s*(\d+)/g,' $1 ').split(/[^a-z0-9]+/).filter(Boolean)
}
function matchesTerms(book,terms){
 return terms.every(t=>/^volume\d+$/.test(t)?Number(book.serie.match(/^Volume (\d+)$/i)?.[1])===Number(t.slice(6)):/^\d{1,3}$/.test(t)?+t===+book.n:book.query.includes(t))
}
function showResults(){
 const terms=searchTerms(search.value)
 if(!terms.length||document.activeElement!==search)return hideResults()
 const matching=featured.map(id=>books[id]).filter(b=>matchesTerms(b,terms))
 if(!matching.length)return hideResults()
 focusIndex=-1
 const picks=matching.slice(0,4)
 suggestions.innerHTML=picks.map((b,i)=>'<button tabindex="-1" role="option" id="suggest'+i+'" aria-selected="false" data-act="detail" data-id="'+b.id+'">'+picture(b)+'<span><strong>'+b.title+'</strong><small>'+b.serie+'</small></span><b>'+moeda(b.centavos)+'</b></button>').join('')+'<button id="suggest'+picks.length+'" role="option" aria-selected="false" tabindex="-1" data-act="searchall">Ver resultados ('+matching.length+')</button>'
 suggestions.hidden=false;search.setAttribute('aria-expanded','true');search.removeAttribute('aria-activedescendant')
}
search.addEventListener('input',showResults)
search.addEventListener('focus',showResults)
search.addEventListener('keydown',e=>{
 if(suggestions.hidden)return
 const options=all('#suggestions button')
 if(e.key==='Escape'){e.preventDefault();hideResults();return}
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){
  e.preventDefault()
  focusIndex=focusIndex<0?(e.key==='ArrowUp'?options.length-1:0):(focusIndex+(e.key==='ArrowDown'?1:-1)+options.length)%options.length
  options.forEach((opt,i)=>opt.setAttribute('aria-selected',focusIndex===i))
  search.setAttribute('aria-activedescendant',options[focusIndex].id)
  options[focusIndex].scrollIntoView({block:'nearest'})
 }
 if(e.key==='Enter'&&focusIndex!==-1){
  e.preventDefault();e.stopImmediatePropagation();options[focusIndex].click()
 }
},true)
document.addEventListener('pointerdown',e=>{if(!e.target.closest('.search'))hideResults()})
document.addEventListener('focusin',e=>{if(!e.target.closest('.search'))hideResults()})
suggestions.addEventListener('click',e=>{
 const option=e.target.closest('button')
 if(!option)return
 hideResults()
 if(option.dataset.act==='searchall'){
  search.blur();closeFilters();$('#catalogo').scrollIntoView()
 }
})
window.addEventListener('hashchange',hideResults)
