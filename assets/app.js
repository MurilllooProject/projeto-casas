window.closeHouse=function(){var m=document.getElementById('hmodal');if(m)m.classList.remove('open');};
// ficha de due diligence (motor em dd.py; aqui só desenha o que ele calculou)
window.montarDD=function(h){
  var e=function(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');};
  var d=h.dd; if(!d) return '';
  var al=(d.alertas||[]).map(function(a){return '<div class="dda '+a.s+'">'+e(a.t)+'</div>';}).join('');
  var ck=(d.checklist||[]).map(function(c){
    return '<li><span class="bx'+(c.ok?'':' no')+'">'+(c.ok?'✓':'☐')+'</span>'
      +'<span><span class="it">'+e(c.i)+'</span> — <span class="nt">'+e(c.n)+'</span></span></li>';}).join('');
  return '<div class="dd">'
    +(al?'<h4>⚠️ Antes de dar lance — riscos deste imóvel</h4>'+al:'')
    +'<h4>Checklist de due diligence</h4><ul class="ddc">'+ck+'</ul>'
    +(d.passo?'<div class="ddp"><b>Próximo passo:</b> '+e(d.passo)+'</div>':'')
    +'</div>';
};
window.openHouse=function(h){
  var VL={g:'Comprar',y:'Observar',r:'Passar'},VC={g:'#3FB56B',y:'#D3A53A',r:'#DB5B4E'};
  var v=h.v||'g';
  var money=function(n){return (n==null||n==='')?'—':'US$ '+Math.round(n).toLocaleString('pt-BR');};
  var cls=function(x,g,y){return x==null?'':(x>=g?'g':(x>=y?'y':'r'));};
  var esc=function(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');};
  var dec=function(x){return x==null?'—':(''+x).replace('.',',');};
  document.getElementById('hhead').innerHTML=
    '<span class="hv" style="background:'+VC[v]+'22;color:'+VC[v]+'"><span class="d" style="background:'+VC[v]+'"></span>'+VL[v]+'</span>'
    +'<button class="hx" onclick="closeHouse()">✕</button>';
  var specs=[h.type,h.beds&&h.beds+' bd',h.baths&&h.baths+' ba',h.units&&h.units+' un'].filter(Boolean).map(esc).join(' · ');
  var trig=(v!=='g'&&h.trig)?'<div class="htrig">🎯 Vira 🟢 verde se o preço ≤ '+money(h.trig)+'</div>':'';
  // situação do anúncio (cruzamento com os portais) — no topo, antes de tudo,
  // porque muda se vale a pena continuar lendo o resto
  var sit=h.sit?('<div class="hsit '+esc(h.sit.tipo)+'">'
    +(h.sit.tipo==='vendido'?'🔴 Já '+esc(h.sit.motivo):'🟠 Anúncio fora do ar — reconferir')
    +'<span>portal '+esc(h.sit.portal||'')+(h.sit.quando?' · '+esc(h.sit.quando.split('-').reverse().join('/')):'')+'</span></div>'):'';
  document.getElementById('hbody').innerHTML=
    sit
    +'<div class="haddr">'+esc(h.address)+'</div>'
    +'<div class="hsub">'+[esc(h.city),specs].filter(Boolean).join(' · ')+'</div>'
    +'<div class="hprice">'+money(h.price)+'</div>'
    +(h.rent?'<div class="hrent">aluguel estimado '+money(h.rent)+'/mês</div>':'')
    +'<div class="hgrid">'
    +'<div class="hstat"><div class="k">Cap rate</div><div class="v '+cls(h.cap,6,4)+'">'+(h.cap!=null?dec(h.cap)+'%':'—')+'</div></div>'
    +'<div class="hstat"><div class="k">Cash flow/mês</div><div class="v '+(h.cfm>=100?'g':(h.cfm>=-50?'y':'r'))+'">'+money(h.cfm)+'</div></div>'
    +'<div class="hstat"><div class="k">CF / unidade</div><div class="v">'+money(h.cfu)+'</div></div>'
    +'<div class="hstat"><div class="k">DSCR</div><div class="v '+cls(h.dscr,1.2,1)+'">'+dec(h.dscr)+'</div></div>'
    +'</div>'
    +trig
    +(h.note?'<div class="hnote">'+esc(h.note)+'</div>':'')
    // financiamento pela entrada mínima + mercado da cidade (bloco /*MERCADO*/)
    +(window.blocoMercado?window.blocoMercado(h):'')
    // ficha de due diligence: alertas + checklist + próximo passo
    +montarDD(h)
    +(function(){
       // resolvedor único (bloco /*LINKS*/, alimentado pelo teste real de cada link)
       var l=(window.linkAnuncio||function(a,u){u=/^https?:\/\//i.test(u||'')?u:'';return {url:u,direto:!!u,verificado:false,zillow:u,zillowExato:false,portal:u,portalOk:false,busca:u};})
             (h.address||h.addr, h.src||h.url);
       return '<div class="hcta">'
         +'<a class="primary" href="'+esc(l.url)+'" target="_blank" rel="noopener">'+(l.direto?'Ver anúncio':'Abrir no Zillow')+' ↗</a>'
         +'<a class="ghost" href="analisador.html">Analisar deal</a></div>'
         +'<div class="hlnota">'
           +(l.zillowExato?'':'<a href="'+esc(l.zillow)+'" target="_blank" rel="noopener">Zillow ↗</a> · ')
           +((l.portalOk&&l.zillowExato)?'<a href="'+esc(l.portal)+'" target="_blank" rel="noopener">portal original ↗</a> · ':'')
           +'<a href="'+esc(l.busca)+'" target="_blank" rel="noopener">buscar endereço ↗</a>'
           +(l.direto?'':'<br>sem ID do imóvel — o Zillow abre pela busca do endereço')
         +'</div>';
     })();
  document.getElementById('hmodal').classList.add('open');
};

// ---- teclado (a11y) ----
// O que abre com clique tambem abre com Enter/Espaco. Com a ficha aberta: Esc
// fecha, Tab circula so dentro dela e o resto da pagina fica inerte. Ao fechar
// (Esc, X ou clique fora), o foco volta para o que abriu a ficha.
// Abrir/fechar e detectado pela classe .open do #hmodal: pega todo caminho
// (openHouse do card, do mapa, closeHouse do X) sem depender de quem chamou.
(function(){
  var SEL='article[onclick],tr[onclick],li[onclick]';
  var FOCAVEIS='a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),'+
               'textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
  var m=document.getElementById('hmodal');
  var origem=null,inertes=[];
  function um(el){
    if(el.hasAttribute('data-tecla'))return;
    el.setAttribute('data-tecla','');
    if(!el.hasAttribute('tabindex'))el.setAttribute('tabindex','0');
    if(el.tagName!=='TR'&&!el.getAttribute('role'))el.setAttribute('role','button');
  }
  function marcar(raiz){
    if(raiz.matches&&raiz.matches(SEL))um(raiz);
    if(!raiz.querySelectorAll)return;
    var els=raiz.querySelectorAll(SEL);
    for(var i=0;i<els.length;i++)um(els[i]);
  }
  function abriu(){
    var a=document.activeElement;
    origem=(a&&a!==document.body&&!m.contains(a))?a:null;
    // tudo fora da ficha fica inerte (nem foco, nem clique, nem leitor de tela)
    for(var n=m;n.parentElement;n=n.parentElement){
      var irmaos=n.parentElement.children;
      for(var i=0;i<irmaos.length;i++){
        var s=irmaos[i];
        if(s!==n&&!s.inert&&!/^(SCRIPT|STYLE|LINK)$/.test(s.tagName)){s.inert=true;inertes.push(s);}
      }
      if(n.parentElement===document.body)break;
    }
    var c=m.querySelector('.hcard');
    if(c){c.setAttribute('tabindex','-1');c.focus();}
  }
  function fechou(){
    for(var i=0;i<inertes.length;i++)inertes[i].inert=false;
    inertes=[];
    if(origem&&document.contains(origem))origem.focus();
    origem=null;
  }
  if(m&&window.MutationObserver){
    var aberto=m.classList.contains('open');
    new MutationObserver(function(){
      var agora=m.classList.contains('open');
      if(agora!==aberto){aberto=agora;if(agora)abriu();else fechou();}
    }).observe(m,{attributes:true,attributeFilter:['class']});
  }
  document.addEventListener('keydown',function(e){
    if(m&&m.classList.contains('open')){
      if(e.key==='Escape'){if(window.closeHouse)window.closeHouse();return;}
      if(e.key==='Tab'){
        var fs=[].filter.call(m.querySelectorAll(FOCAVEIS),function(x){return x.getClientRects().length>0;});
        if(!fs.length){e.preventDefault();return;}
        var pri=fs[0],ult=fs[fs.length-1],at=document.activeElement,fora=!m.contains(at)||at===m.querySelector('.hcard');
        if(e.shiftKey&&(at===pri||fora)){e.preventDefault();ult.focus();}
        else if(!e.shiftKey&&(at===ult||!m.contains(at))){e.preventDefault();pri.focus();}
      }
      return;
    }
    var t=e.target;
    if((e.key==='Enter'||e.key===' ')&&t&&t.hasAttribute&&t.hasAttribute('data-tecla')){
      e.preventDefault();t.click();
    }
  });
  marcar(document);
  if(window.MutationObserver)new MutationObserver(function(ms){
    for(var i=0;i<ms.length;i++)for(var j=0;j<ms[i].addedNodes.length;j++){
      var n=ms[i].addedNodes[j];if(n.nodeType===1)marcar(n);
    }
  }).observe(document.body,{childList:true,subtree:true});
})();
