/*MERCADO*/
// gerado por 07-automacao/inject_mercado.py — dado de mercado + financiamento
// por imóvel. Fontes: Freddie Mac PMMS (juros) e Zillow Research (cidade).
var MERCADO={"Pomona":{"zhvi":745114,"v1":5.2,"v5":8.4,"v10":8.0,"corte":20.5},"West Orange":{"zhvi":685854,"zori":2859,"v1":8.3,"v5":7.6,"v10":6.6,"dias":19,"corte":15.3},"Elizabeth":{"zhvi":542544,"zori":2211,"v1":3.0,"v5":7.4,"v10":9.9,"corte":14.9},"Linden":{"zhvi":545446,"zori":2420,"v1":1.6,"v5":6.9,"v10":8.5,"corte":19.5},"Roselle":{"zhvi":511757,"zori":2463,"v1":1.5,"v5":6.8,"v10":11.3,"corte":16.5},"Union City":{"zhvi":572938,"zori":2337,"v1":4.1,"v5":6.7,"v10":7.7,"corte":19.6},"Plainfield":{"zhvi":508547,"zori":2260,"v1":0.3,"v5":6.7,"v10":10.7,"corte":19.3},"Irvington":{"zhvi":420266,"zori":1929,"v1":4.5,"v5":6.5,"v10":11.7,"corte":16.6},"East Orange":{"zhvi":479576,"zori":2081,"v1":1.0,"v5":6.1,"v10":10.5,"corte":16.2},"Rahway":{"zhvi":531827,"zori":2449,"v1":1.5,"v5":6.1,"v10":8.5,"corte":21.1},"Suffern":{"zhvi":596592,"v1":4.7,"v5":5.8,"v10":4.7,"corte":24.0},"Bloomfield":{"zhvi":605026,"zori":2458,"v1":3.4,"v5":5.7,"v10":7.0,"dias":21,"corte":13.0},"Teaneck":{"zhvi":687932,"zori":3313,"v1":2.6,"v5":5.7,"v10":5.9,"dias":33,"corte":20.3},"Fort Lee":{"zhvi":595905,"zori":3673,"v1":7.7,"v5":5.1,"v10":4.3,"dias":57,"corte":17.2},"Englewood":{"zhvi":631447,"zori":2986,"v1":3.0,"v5":5.0,"v10":5.1,"corte":17.9},"Hackensack":{"zhvi":474514,"zori":2694,"v1":3.7,"v5":4.7,"v10":5.8,"dias":35,"corte":19.9},"Bayonne":{"zhvi":590999,"zori":2369,"v1":2.6,"v5":4.6,"v10":7.1,"corte":20.7},"West New York":{"zhvi":462358,"zori":2479,"v1":1.9,"v5":4.3,"v10":5.9,"corte":19.2},"Newark":{"zhvi":478340,"zori":2108,"v1":-0.8,"v5":3.8,"v10":6.9,"dias":48,"corte":15.6},"Jersey City":{"zhvi":664702,"zori":2988,"v1":0.7,"v5":2.3,"v10":4.9,"corte":20.8}};
var JUROS={"r30":7.11,"r15":6.45,"data":"12/11/2026","min12":5.98,"max12":7.4};
var NOI={"93 Davenport Ave, Newark, NJ":57925,"419 Jelliff Ave, Newark, NJ":50800,"345 Summer Ave, Newark, NJ":43643,"626 S 20th St, Newark, NJ":40710,"126 Scofield St, Newark, NJ":54167,"51 Myrtle Ave, Newark, NJ":43262,"114 Peck Ave, Newark, NJ":40155,"48 Seymour Ave, Newark, NJ":40137,"254 Parker St, Newark, NJ":34287,"26 Clinton Pl, Newark, NJ":38288,"9 Emerson Pl, Newark, NJ":30900,"184 W Runyon St, Newark, NJ":31589,"268 Walnut St, Newark, NJ":27000,"23 Foundry St, Newark, NJ":27500,"28 Underwood St, Newark, NJ":32700,"235-237 Lehigh Ave, Newark, NJ":37100,"63 Chadwick Ave, Newark, NJ":38800,"595-597 N 5th St, Newark, NJ":37900,"637-639 Parker St, Newark, NJ":34800,"149 Pomona Ave, Newark, NJ":17300,"34 Holland St, Newark, NJ":15594,"204 Astor St, Newark, NJ":13100,"346 S 20th St, Newark, NJ":17100,"16 Crittenden St, Newark, NJ":17500,"129 Stone St, Newark, NJ":23700,"197 Fairmount Ave, Newark, NJ":19287,"36 Melrose Ave, Newark, NJ":20600,"135 Highland Ave, Newark, NJ":18200,"639 N 8th St, Newark, NJ":45400,"86 N 11th St, Newark, NJ":50674,"623-625 Sanford Ave, Newark, NJ":52000,"575-577 Sand Ford Ave (Sandford Ave), Newark, NJ":47600,"42-46 Mount Prospect Pl, Newark, NJ":34000,"12 Rutgers Dr #12, Newark, NJ":17100,"184 Sunset Ave, Newark, NJ":15900,"72-74 Willoughby St, Newark, NJ":31400,"67 Weequahic Ave, Newark, NJ":47300,"509-511 Ridge St, Newark, NJ":11500,"65 38th St, Irvington, NJ 07111":39104,"104 Grace St, Irvington, NJ 07111":17313,"135 21st St, Irvington, NJ 07111":33501,"332 21st St, Irvington, NJ 07111":33240,"27 Wolf Pl, Irvington, NJ 07111":32573,"613 S 20th St, Irvington, NJ 07111":19052,"858 Avenue C, Bayonne, NJ 07002":22059,"723 Kennedy Blvd, Bayonne, NJ 07002":26113,"82 E 26th St, Bayonne, NJ 07002":40061,"98 W 15th St, Bayonne, NJ 07002":24472,"37 E 31st St, Bayonne, NJ 07002":24492,"233 N 18th St, East Orange, NJ 07017":35290,"95 Crawford St, East Orange, NJ 07018":17257,"17 Cottage Place, East Orange, NJ 07017":17151,"76 Amherst St, East Orange, NJ 07018":17698,"495 S Clinton St, East Orange, NJ 07018":16140,"415 Central Blvd, Fort Lee, NJ 07024":28242,"424 Myrtle Ave, Fort Lee, NJ 07024":28200,"805 Fairview Ln, Fort Lee, NJ 07024":29304,"422 Myrtle Ave, Fort Lee, NJ 07024":21300,"1543 11th St, Fort Lee, NJ 07024":10992,"130 Park Ave, Englewood, NJ 07631":56079,"306 Grand Ave, Englewood, NJ 07631":32641,"136 Park Ave, Englewood, NJ 07631":48997,"182 W Palisade Ave, Englewood, NJ 07631":29264,"957-959 Olive St, Elizabeth, NJ 07201":28717,"415 Magie Ave, Elizabeth, NJ 07208":44138,"523 Richmond St, Elizabeth, NJ 07202":24850,"626 Fulton St, Elizabeth, NJ 07206":29261,"1124 Hampton Place, Elizabeth, NJ 07201":50789,"407 Jefferson Ave, Elizabeth, NJ 07201":63103,"1807 Manhattan Ave, Union City, NJ 07087":29720,"2107 Palisade Ave, Union City, NJ 07087":51197,"418 7th St, Union City, NJ 07087":45524,"609 38th St, Union City, NJ 07087":50897,"1709 Palisade Ave, Union City, NJ 07087":51895,"80 McAdoo Ave, Jersey City, NJ 07305":36867,"166 Cator Ave, Jersey City, NJ 07305":38429,"197 Garfield Ave, Jersey City, NJ 07305":36971,"25 Greenville Ave, Jersey City, NJ 07305":71888,"13 Bayside Pl, Jersey City, NJ 07305":44305,"80 Belleville Ave, Bloomfield, NJ 07003":17380,"10 Almira St, Bloomfield, NJ 07003":19903,"205 Broughton Ave, Bloomfield, NJ 07003":21877,"54 Broughton Ave, Bloomfield, NJ 07003":18017,"27 Almira St, Bloomfield, NJ 07003":20452,"31 Robinson St, Teaneck, NJ 07666":30262,"17 Westview Terrace, Teaneck, NJ 07666":28012,"47 W Englewood Ave, Teaneck, NJ 07666":29702,"1720 Teaneck Rd, Teaneck, NJ 07666":25222,"191 James St, Hackensack, NJ 07601":27159,"383 Haynes St, Hackensack, NJ 07601":24015,"314 Atlantic St, Hackensack, NJ 07601":29003,"90 Ackerson St, Hackensack, NJ 07601":37979,"99 Kansas St, Hackensack, NJ 07601":21298,"480 Washington Ave, Hackensack, NJ 07601":29088,"1129 Spruce St, Roselle, NJ":29632,"1112 Morris St, Roselle, NJ":30415,"221-223 E 2nd Ave, Roselle, NJ":19250,"818-820 2nd Pl, Plainfield, NJ":49196,"425 John St, Plainfield, NJ":32433,"1310 E Henry St, Linden, NJ":31907,"2408 E Edgar Rd, Linden, NJ":34010,"435 Miner Ter, Linden, NJ":28490,"1652-1654 Park St, Rahway, NJ":33889,"763 Audrey Dr, Rahway, NJ":36021,"1011 Bryant St, Rahway, NJ":25506,"912 Randolph Ave, Rahway, NJ":28750,"201-203 Watchung Ave, West Orange, NJ":76306,"24 Dean St, West Orange, NJ":36813,"9 Joyce St, West Orange, NJ":78774,"6011 Van Buren Pl, West New York, NJ":38551,"608 57th St, West New York, NJ":37784,"6203 Adams St, West New York, NJ":37410};          // NOI anual exato, do mesmo motor que fecha o veredito

// Entrada mínima do financiamento convencional para imóvel de INVESTIMENTO.
// Não é a entrada que a Zillow exibe (ela bloqueia leitura automática, 403):
// é a regra que define o piso que um banco aceita.
window.entradaMin=function(u){return (u||1)>=2?.25:.15;};

// PMMS é de quem vai MORAR na casa. Investimento paga acima, e LTV acima de
// 75% paga mais ainda. Prêmio é estimativa — está escrito na tela.
window.taxaInvest=function(down){return JUROS.r30+(down<.25?1.6:0.95);};

window.finan=function(price,units,down){
  if(!price) return null;
  if(down==null) down=window.entradaMin(units);
  var taxa=window.taxaInvest(down), r=taxa/100/12, n=360, loan=price*(1-down);
  var pmt=r>0? loan*r/(1-Math.pow(1+r,-n)) : loan/n;
  return {down:down,entrada:price*down,loan:loan,taxa:taxa,pmt:pmt,ano:pmt*12};
};

// Retorno TOTAL projetado. O semáforo mede só cash flow, que nos verdes da
// carteira é ~25% do retorno — os outros ~75% são amortização e valorização.
// Aqui o retorno é a posição final (equity + cash flow acumulado) sobre a
// entrada, anualizada. Dividir o GANHO pela entrada subestima: a entrada volta
// junto com o ganho no fim.
window.retorno=function(h,down,anos){
  anos=anos||5;
  var price=h.price, units=h.units||1, c=MERCADO[h.city];
  if(!price||!c||c.v5==null) return null;
  var noi=NOI[h.address||h.addr];
  if(noi==null&&h.cap!=null) noi=h.cap/100*price;
  if(noi==null) return null;
  var f=window.finan(price,units,down);
  if(!f||f.entrada<=0) return null;
  var r=f.taxa/100/12, n=360, k=anos*12;
  var saldo=f.loan*(Math.pow(1+r,n)-Math.pow(1+r,k))/(Math.pow(1+r,n)-1);
  var valor=price*Math.pow(1+c.v5/100,anos);
  var cf=(noi-f.ano)*anos;                 // pode ser negativo
  var fim=(valor-saldo)+cf;                // equity + o que entrou no bolso
  return {anos:anos,down:f.down,entrada:f.entrada,cf:cf,amort:f.loan-saldo,
          val:valor-price,fim:fim,cresc:c.v5,
          roi:fim>0?(Math.pow(fim/f.entrada,1/anos)-1)*100:null};
};

window.blocoMercado=function(h){
  var price=h.price, units=h.units||1;
  if(!price) return '';
  var noi=NOI[h.address||h.addr];
  // sem NOI exato, cai no cap rate já exibido no card (1 casa decimal)
  if(noi==null && h.cap!=null) noi=h.cap/100*price;
  var d=window.money0, m2=function(n){return 'US$ '+Math.round(n).toLocaleString('pt-BR');};
  var pc=function(n,c){return (n==null?'—':(n<0?'−':'')+Math.abs(n).toFixed(c==null?1:c).replace('.',',')+'%');};
  var sin=function(n){return n==null?'—':(n>0?'+':(n<0?'−':''))+Math.abs(n).toFixed(1).replace('.',',')+'%';};

  // dentro da tabela o "US$ " repetido 9 vezes é o que estourava a largura no
  // celular e cortava a coluna Sobra/mês. A moeda vai no título do bloco.
  var m3=function(n){return Math.round(n).toLocaleString('pt-BR');};
  function cenario(down,rot,destaque){
    var f=window.finan(price,units,down); if(!f) return '';
    var cf=noi!=null? (noi-f.ano)/12 : null;
    var ds=(noi!=null&&f.ano>0)? noi/f.ano : null;
    var cor=cf==null?'':(cf>=100?'g':(cf>=-50?'y':'r'));
    return '<tr'+(destaque?' class="on"':'')+'>'
      +'<th>'+rot+'<span>'+pc(f.down*100,0)+' · '+pc(f.taxa,2)+'</span></th>'
      +'<td>'+m3(f.entrada)+'</td>'
      +'<td>'+m3(f.pmt)+'</td>'
      +'<td class="'+cor+'">'+(cf==null?'—':m3(cf))+'</td>'
      +'<td class="dsc">'+(ds==null?'—':ds.toFixed(2).replace('.',','))+'</td></tr>';
  }

  var min=window.entradaMin(units);
  var linhas=cenario(min,'Entrada mínima',true);
  if(min<.25) linhas+=cenario(.25,'Padrão',false);
  linhas+=cenario(.40,'Conservador',false);

  var regra=units>=2
    ? 'Mínimo de 25% porque tem '+units+' unidades — imóvel de investimento de 2 a 4 unidades não desce disso.'
    : 'Mínimo de 15% por ser 1 unidade. Abaixo de 25% de entrada o banco cobra taxa maior, já refletido acima.';

  var fin='<div class="mbloco"><div class="mh">Financiamento <span>estimativa</span>'
    +'<span>US$</span></div>'
    +'<div class="mrolo"><table class="mtab"><thead><tr><th>Cenário</th><th>Entrada</th>'
    +'<th>Parcela/mês</th><th>Sobra/mês</th><th class="dsc">DSCR</th></tr></thead><tbody>'
    +linhas+'</tbody></table></div>'
    +'<div class="mnota">'+regra+' Taxa = '+pc(JUROS.r30,2)+' do Freddie Mac ('+JUROS.data+') '
    +'mais prêmio de investidor. O prêmio é estimativa nossa, não cotação — a taxa real vem '
    +'da sua carta de aprovação. "Sobra/mês" já desconta imposto, seguro, vacância, '
    +'administração e manutenção.</div></div>';

  // ---- retorno total projetado ----
  var ret='', R=window.retorno(h,min);
  if(R&&R.roi!=null){
    var partes=[['Cash flow',R.cf,'#3FB56B'],['Amortização',R.amort,'#6E8FD6'],
                ['Valorização',R.val,'#C9A227']];
    var soma=partes.reduce(function(s,p){return s+Math.max(0,p[1]);},0);
    var barra=soma>0? '<div class="mbar">'+partes.map(function(p){
      return p[1]<=0?'':'<i style="width:'+(p[1]/soma*100).toFixed(1)+'%;background:'+p[2]+'"></i>';
    }).join('')+'</div>' : '';
    var det=partes.map(function(p){
      var pc2=soma>0&&p[1]>0? Math.round(p[1]/soma*100)+'%' : '—';
      return '<div class="mli"><span><em style="background:'+p[2]+'"></em>'+p[0]+'</span>'
        +'<b class="'+(p[1]<0?'r':'')+'">'+m2(p[1])+' <i>'+pc2+'</i></b></div>';
    }).join('');
    // o mesmo imóvel com mais entrada rende menos ao ano: alavancagem é o que
    // muda, não o imóvel. Mostrar lado a lado evita ler o número como "o" retorno.
    var outros=[min,.25,.40].filter(function(v,i,a){return a.indexOf(v)===i;})
      .map(function(dn){var x=window.retorno(h,dn);
        return x&&x.roi!=null? pc(dn*100,0)+' → <b>'+pc(x.roi)+'/ano</b>' : '';})
      .filter(Boolean).join(' · ');
    ret='<div class="mbloco"><div class="mh">Retorno projetado · '+R.anos+' anos <span>projeção</span></div>'
      +'<div class="mroi">'+pc(R.roi)+'<small>ao ano, com entrada de '+m2(R.entrada)+'</small></div>'
      +barra+'<div class="mlist">'+det+'</div>'
      +'<div class="mli tot"><span>Posição no fim</span><b>'+m2(R.fim)+'</b></div>'
      +'<div class="mnota">Por entrada: '+outros+'.<br>'
      +'Valorização projetada pela média de 5 anos de '+h.city+' ('+sin(R.cresc)+' ao ano) — '
      +'é projeção, não promessa. Não desconta custo de compra e venda nem imposto sobre ganho. '
      +'O semáforo continua medindo risco: valorização não paga parcela em mês vago.</div></div>';
  }

  // ---- registro oficial do municipio (MOD-IV / NJ OGIS) ----
  var reg='';
  var temReg=h.aval||h.vend||h.anoreg||h.dwell||h.ppsf;
  if(temReg){
    var et=function(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');};
    var ri=[];
    if(h.ppsf)  ri.push(['Preço por pé²',m2(h.ppsf)]);
    if(h.aval)  ri.push(['Avaliação do município',m2(h.aval)
                  +(price?' <b class="'+(h.aval<price?'r':'g')+'">'+sin((h.aval/price-1)*100)+'</b>':'')]);
    if(h.vend)  ri.push(['Última venda',m2(h.vend)+(h.vdata?' <i>'+et(h.vdata).replace('-','/')+'</i>':'')]);
    if(h.anoreg)ri.push(['Ano de construção',et(h.anoreg)]);
    if(h.taxr||h.tax) ri.push(['Imposto do ano',m2(h.taxr||h.tax)]);
    // conflito de unidades: o anuncio diz X, a prefeitura registra Y. Em NJ
    // isso costuma ser unidade extra sem legalizar — nao da pra alugar nem
    // segurar. E o nosso "por unidade" divide pelo numero do anuncio.
    var alerta='';
    if(h.dwell&&h.dwell!==units){
      var VT={g:'Comprar',y:'Observar',r:'Passar'};
      // não basta avisar: mostro a conta refeita pela contagem do município,
      // porque em 3 dos 9 verdes ela vira vermelho
      var conta = h.cv
        ? '<div class="mcons"><div class="mch">Se valer o registro · '+h.dwell+' unidades</div>'
          +'<div class="mcg">'
          +'<div><span>Veredito</span><b class="'+h.cv+'">'+(VT[h.cv]||'—')+'</b></div>'
          +'<div><span>Cash flow/mês</span><b class="'+(h.ccfm>=100?'g':(h.ccfm>=-50?'y':'r'))+'">'
             +m2(h.ccfm)+'</b></div>'
          +'<div><span>Cap rate</span><b>'+pc(h.ccap)+'</b></div>'
          +'<div><span>DSCR</span><b>'+(h.cdscr!=null?String(h.cdscr).replace('.',','):'—')+'</b></div>'
          +'</div></div>'
        : '';
      alerta='<div class="malerta">O anúncio diz <b>'+units+' unidade'+(units>1?'s':'')+'</b>, '
        +'o registro do município diz <b>'+h.dwell+'</b>. Em NJ isso costuma ser unidade '
        +'a mais sem legalizar — não se aluga legalmente nem entra no seguro.'
        +conta
        +'<div class="mcnota">O aluguel foi reduzido na proporção das portas: é premissa, '
        +'não medição. Quem resolve é o certificado de ocupação da prefeitura — confirmar '
        +'antes de ofertar.</div></div>';
    }
    reg='<div class="mbloco"><div class="mh">Registro do município <span>oficial</span></div>'
      +'<div class="mlist">'+ri.map(function(x){
          return '<div class="mli"><span>'+x[0]+'</span><b>'+x[1]+'</b></div>';}).join('')
      +'</div>'+alerta+'</div>';
  }

  var c=MERCADO[h.city];
  if(!c) return fin+ret+reg;
  var pu=Math.round(price/units), dif=c.zhvi?Math.round((pu/c.zhvi-1)*100):null;
  var itens=[];
  if(c.v5!=null)  itens.push(['Valorização 5 anos',sin(c.v5)+' ao ano']);
  if(c.v10!=null) itens.push(['Valorização 10 anos',sin(c.v10)+' ao ano']);
  if(c.zhvi)      itens.push(['Valor típico na cidade',m2(c.zhvi)+' por moradia']);
  itens.push(['Este imóvel',m2(pu)+' por unidade'+(dif==null?'':' <b class="'+(dif<0?'g':'r')+'">'+sin(dif)+'</b>')]);
  if(c.zori)      itens.push(['Aluguel típico (Zillow)',m2(c.zori)+'/mês por unidade']);
  if(c.dias!=null)  itens.push(['Tempo até fechar',c.dias+' dias']);
  if(c.corte!=null) itens.push(['Anúncios que cortam preço',pc(c.corte)]);

  var merc='<div class="mbloco"><div class="mh">'+h.city+' hoje <span>Zillow</span></div>'
    +'<div class="mlist">'+itens.map(function(i){
        return '<div class="mli"><span>'+i[0]+'</span><b>'+i[1]+'</b></div>';}).join('')
    +'</div></div>';
  return fin+ret+reg+merc;
};

// Informação da ÁREA — usada no painel de cidade do mapa. Uma linha por dado,
// só o que muda decisão: quanto sobe, quanto custa a moradia típica, e quão
// rápido fecha (que é o espaço de negociação).
window.mercadoArea=function(cidade){
  var c=MERCADO[cidade];
  if(!cidade||cidade==='all'||!c) return '';
  var m2=function(n){return 'US$ '+Math.round(n).toLocaleString('pt-BR');};
  var sin=function(n){return (n>0?'+':(n<0?'−':''))+Math.abs(n).toFixed(1).replace('.',',')+'%';};
  var it=[];
  if(c.v5!=null)    it.push(['valoriza',sin(c.v5)+'/ano <i>5 anos</i>']);
  if(c.zhvi)        it.push(['moradia típica',m2(c.zhvi)]);
  if(c.zori)        it.push(['aluguel típico',m2(c.zori)+'/mês']);
  if(c.dias!=null)  it.push(['fecha em',c.dias+' dias']);
  if(c.corte!=null) it.push(['cortam preço',c.corte.toFixed(1).replace('.',',')+'%']);
  if(!it.length) return '';
  return '<div class="cmt">Mercado · Zillow</div>'+it.map(function(x){
    return '<div class="cmi"><span>'+x[0]+'</span><b>'+x[1]+'</b></div>';}).join('');
};
/*/MERCADO*/