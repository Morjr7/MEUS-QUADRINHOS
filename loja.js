const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const paths={search:'M20 20l-5-5 M17 10A7 7 0 1 1 3 10A7 7 0 1 1 17 10',user:'M21 12a9 9 0 1 1-18 0a9 9 0 1 1 18 0 M6 18q6-8 12 0M15 9a3 3 0 1 1-6 0a3 3 0 1 1 6 0',cart:'M2 3h3l3 13h11l3-10H6M10 20h.2M18 20h.2',home:'M2 11L12 2l10 9h-3v10h-5v-7h-4v7H5V11Z',grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',news:'M5 4h16v16H5zM2 7v11q0 2 3 2M8 8h4v4H8zM15 8h3M15 12h3M8 16h10',star:'M12 2l3 6.5 7 1-5 5 1 7-6-3.5-6 3.5 1-7-5-5 7-1z',head:'M3 13V11a9 9 0 0 1 18 0v5q0 5-9 5M3 11h4v7H3zM17 11h4v7h-4z',filter:'M2 3h20l-8 10v7l-4 2v-9z',list:'M3 5h1m4 0h13M3 12h1m4 0h13M3 19h1m4 0h13'}
const icon=k=>'<i><svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="'+(['filter','home'].includes(k)?'currentColor':'none')+'"><path d="'+paths[k]+'"/></svg></i>'
all('[data-i]').forEach(e=>e.outerHTML=icon(e.dataset.i))
const key='mq-v1',db=JSON.parse(localStorage.getItem(key)||'{"fav":[],"cart":[],"orders":[],"stars":{},"name":"","view":"grid"}')
let page=1,mode='inicio',timer
const save=()=>{localStorage.setItem(key,JSON.stringify(db));$('#badge').textContent=db.cart.length}
const groups=[['Editora','Marvel','DC Comics','Panini','Outras'],['Categoria','Super-Heróis','Ficção científica','Terror','Mangá','Graphic Novels','HQs Independentes'],['Preço','Até R$ 50,00','R$ 50,01 – R$ 100,00','Acima de R$ 100,00'],['Personagem',...new Set(livros.map(l=>l[0]))]]
$('#opcoes').innerHTML=groups.map(([g,...a],j)=>'<details '+(j<3?'open':'')+'><summary>'+g+'</summary>'+a.map(v=>'<label><input type="checkbox" name="g'+j+'" value="'+v+'">'+v+'</label>').join('')+'</details>').join('')
const normal=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim()
const books=livros.map(([hero,serie,n,h,path,centavos],id)=>({centavos,hero,serie,n,h,id,cat:h===1?'Ficção científica':h===4?'Terror':'Super-Heróis',title:hero+' • Cap. '+n,url:'https://github.com/Morjr7/MEUS-QUADRINHOS/blob/2b4a62476cb13262abe1979797ba69e82d96d3de/QUADRINHOS/MARVEL%20INDIVIDUAL/'+path.split('/').map(encodeURIComponent).join('/')+'?raw=true'}))
const moeda=valor=>(valor/100).toLocaleString('pt-BR',{style:'currency',currency:'BRL'})
const total=ids=>moeda(ids.reduce((s,id)=>s+books[id].centavos,0))
const featured=books.map(b=>b.id).sort((a,b)=>books.slice(0,a).filter(x=>x.h===books[a].h).length-books.slice(0,b).filter(x=>x.h===books[b].h).length)
function button(act,label,id='',cls=''){return '<button class="'+cls+'" data-act="'+act+'" data-id="'+id+'">'+label+'</button>'}
function cover(b){return '<button class="cover" aria-label="Ver '+b.title+'" data-act="detail" data-id="'+b.id+'"></button>'}
function buy(id){return button('buy',icon('cart')+(db.cart.includes(id)?'No carrinho':'Comprar'),id,'red')}
function fav(id){return '<button data-act="fav" data-id="'+id+'" class="fav '+(db.fav.includes(id)?'on':'')+'" aria-label="Favoritar" aria-pressed="'+db.fav.includes(id)+'">'+(db.fav.includes(id)?'♥':'♡')+'</button>'}
function card(id){
 const b=books[id],r=db.stars[id]||0
 return '<article>'+cover(b)+'<div class="info">'+button('detail',b.title,id,'title')+'<div class="sub">'+b.serie+'</div><div class="rating">'+[1,2,3,4,5].map(n=>'<button aria-label="Dar '+n+' estrelas" data-act="rate" data-id="'+id+'" data-n="'+n+'" class="'+(r>=n?'on':'')+'">★</button>').join('')+' ('+(r?1:0)+')'+fav(id)+'</div><div class="actions"><strong>'+moeda(b.centavos)+'</strong>'+buy(id)+'</div></div></article>'
}
function render(){
 let f=groups.map((_,i)=>all('[name=g'+i+']:checked').map(e=>e.value)),q=normal($('#busca').value).split(/\s+/)
 let ids=featured.filter(id=>{let b=books[id];return(mode!=='favoritos'||db.fav.includes(id))&&['Marvel',b.cat,groups[2][b.centavos<=5000?1:b.centavos<=10000?2:3],b.hero].every((v,i)=>!f[i].length||f[i].includes(v))&&q.every(t=>normal(b.title+' '+b.serie+' capítulo '+b.n+' Marvel '+b.cat).includes(t))})
 const sort=$('#sort').selectedIndex,orders=db.orders.flat()
 if(sort)ids.sort((a,b)=>sort===4?orders.filter(x=>x===b).length-orders.filter(x=>x===a).length:sort===3?books[a].n-books[b].n:(sort===1?1:-1)*(books[a].hero+books[a].serie+books[a].n).localeCompare(books[b].hero+books[b].serie+books[b].n,'pt',{numeric:true}))
 const max=Math.ceil(ids.length/12);page=Math.min(page,max||1)
 let slice=ids.slice(12*(page-1),12*page)
 $('#count').textContent=mode==='favoritos'?'Favoritos ('+ids.length+')':'Mostrando '+slice.length+' de '+ids.length+' produtos'
 $('#cards').className=db.view
 $('#cards').innerHTML=slice.map(card).join('')||'<div class="empty"><h3>'+(mode==='favoritos'&&!db.fav.length?'Você ainda não tem favoritos.':'Nenhuma HQ encontrada.')+'</h3>'+button('reset','Ver todo o catálogo','','red')+'</div>'
 $('#pages').innerHTML=max>1?Array.from({length:max},(_,i)=>button('page',i+1,i+1,page===i+1?'selected':'')).join(''):''
 all('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+mode))
 all('.bar button').forEach(e=>e.classList.toggle('selected',e.dataset.act===db.view))
 $('#badge').textContent=db.cart.length
}
function clear(){all('aside input').forEach(e=>e.checked=false);$('#busca').value='';page=1;render()}
const dlg=$('dialog')
function modal(title,content){$('#panel').innerHTML='<h2>'+title+'</h2>'+content;dlg.showModal();dlg.scrollTop=0}
function notify(t){clearTimeout(timer);$('output').textContent=t;timer=setTimeout(()=>$('output').textContent='',2200)}
function row(id,remove=false){let b=books[id];return '<div class="row"><span>'+b.title+'<small>'+b.serie+' · '+(remove?moeda(b.centavos):'Pedido gratuito anterior')+'</small></span>'+(remove?button('remove','Remover',id):'<a href="'+b.url+'" target="_blank" rel="noopener">Abrir PDF ↗</a>')+'</div>'}
function cart(){modal('Carrinho',db.cart.length?db.cart.map(id=>row(id,true)).join('')+'<h3>Total &nbsp; '+total(db.cart)+'</h3>'+button('checkout','Finalizar compra','','red')+button('close','Continuar escolhendo'):'<p>Seu carrinho está vazio.</p>'+button('close','Voltar ao catálogo','','red'))}
function profile(){
 modal('Minha conta','<p>Perfil salvo neste navegador.</p><form><label>Nome<input required maxlength="48" placeholder="Seu nome"></label><button class="red">Salvar perfil</button></form><h3>Minha biblioteca</h3>'+([...new Set(db.orders.flat())].map(id=>row(id)).join('')||'<p>Nenhum pedido concluído.</p>')+'<h3>Histórico de pedidos</h3>'+db.orders.map((o,i)=>button('order','Pedido #'+(i+1)+' · '+o.length+' HQ(s)',i)).reverse().join(''))
 $('form input').value=db.name;$('form').onsubmit=e=>{e.preventDefault();db.name=$('form input').value.trim();save();dlg.close();notify('Perfil salvo')}
}
function route(){
 dlg.close();mode=location.hash.slice(1)||'inicio';clear()
 if(mode==='noticias')modal('Notícias','<h3>Especial Marvel</h3><p>O catálogo reúne 109 capítulos de oito personagens e franquias. Explore as séries de Cable, Blade e Capitã Marvel.</p>'+['Cable','Blade','Capitã Marvel'].map(h=>button('news',h,books.find(b=>b.hero===h).id)).join(''))
 if(mode==='contato')modal('Contato','<p>Envie uma sugestão ou informe um erro à equipe pelo GitHub. A mensagem será pública. Evite dados pessoais.</p><a class="red" href="https://github.com/Morjr7/MEUS-QUADRINHOS/issues/new" target="_blank" rel="noopener">Escrever no GitHub ↗</a>')
 if(mode==='inicio')scrollTo(0,0)
}
dlg.onclose=()=>{if(!dlg.open&&['contato','noticias'].includes(mode)){history.replaceState(null,'','#catalogo');mode='catalogo';render()}}
dlg.onclick=e=>{if(e.target===dlg&&e.clientX<dlg.getBoundingClientRect().left)dlg.close()}
window.onhashchange=route
$('#busca').oninput=$('#opcoes').onchange=$('#sort').onchange=()=>{page=1;render()}
document.addEventListener('click',e=>{
 let el=e.target.closest('[data-act]');if(!el)return
 let id=+el.dataset.id,b=books[id],act=el.dataset.act
 switch(act){
 case 'close':dlg.close();break
 case 'toggle':$('#filters').classList.toggle('show');break
 case 'clear':clear();break
 case 'reset':location.hash='catalogo';clear();break
 case 'grid':case 'list':db.view=act;save();render();break
 case 'page':page=id;render();$('#catalogo').scrollIntoView();break
 case 'detail':modal(b.title,cover(b)+'<h3>'+b.serie+'</h3><p>Marvel · '+b.cat+' · PDF digital</p><div class="actions"><strong>'+moeda(b.centavos)+'</strong>'+fav(id)+buy(id)+'</div>');break
 case 'fav':db.fav=db.fav.includes(id)?db.fav.filter(x=>x!==id):db.fav.concat(id);save();render();if(dlg.open)el.outerHTML=fav(id);break
 case 'rate':db.stars[id]=db.stars[id]===+el.dataset.n?0:+el.dataset.n;save();render();break
 case 'perfil':profile();break
 case 'buy':if(!db.cart.includes(id))db.cart.push(id);save();render();cart();break
 case 'cart':cart();break
 case 'remove':db.cart=db.cart.filter(x=>x!==id);save();render();cart();break
 case 'checkout':if(db.cart.length)modal('Conferir pedido','<p>'+db.cart.length+' HQ(s) digitais · Total '+total(db.cart)+'</p><p>Pagamento online ainda indisponível. Seus itens continuam no carrinho.</p>'+button('cart','Voltar ao carrinho','','red'));break
 case 'order':modal('Pedido #'+(id+1),db.orders[id].map(x=>row(x)).join('')+button('perfil','Voltar'));break
 case 'news':dlg.close();mode='catalogo';history.replaceState(null,'','#catalogo');$('#busca').value=b.hero;render();break
 }
})
route()
