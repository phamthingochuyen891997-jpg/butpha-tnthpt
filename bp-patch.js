/* B\u1ee9t Ph\u00e1 \u00b7 b\u1ea3n s\u1eeda chung (12/2026)
   \u2013 L\u1eddi gi\u1ea3i: ch\u1ec9 hi\u1ec7n C\u00e1ch gi\u1ea3i + Ghi nh\u1edb + M\u1eb9o; D\u1ecbch / V\u00ec sao sai / \u0110\u1ed3ng ngh\u0129a b\u1ea5m chip m\u1edbi m\u1edf
   \u2013 \u0110\u1ea7u trang g\u1ecdn tr\u00ean \u0111i\u1ec7n tho\u1ea1i (n\u00fat ph\u1ee5 v\u00e0o "\u22ef Th\u00eam")
   \u2013 Mini-quiz \u0111\u1ed3ng ngh\u0129a: ph\u01b0\u01a1ng \u00e1n nhi\u1ec5u c\u00f9ng lo\u1ea1i t\u1eeb, c\u00f9ng b\u00e0i \u0111\u1ecdc, \u0111\u1ed9 d\u00e0i g\u1ea7n nhau
   \u2013 Trang l\u1ed9 tr\u00ecnh: th\u1ebb Tu\u1ea7n 0 (tr\u01b0\u1edbc 04/01/2027), ghi ch\u00fa tu\u1ea7n c\u00f2n T\u1ebft */
(function(){
if(window.__bpPatch) return; window.__bpPatch=1;
var ready=function(f){ if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',f); else f(); };
var G=function(n){ try{ return eval(n); }catch(e){ return undefined; } }; // \u0111\u1ecdc bi\u1ebfn const c\u1ee7a trang (D, st, KEY)

/* ================= TRANG \u0110\u1ec0 ================= */
function exam(){
  if(!/de-\d\d\.html/.test(location.pathname) || !document.querySelector('.exp .verdict')) return;
  document.body.classList.add('bpx');
  var KEY=G('KEY')||{}, st=G('st')||{ans:{}};
  var NAME={vi:'D\u1ecbch',how:'C\u00e1ch gi\u1ea3i',el:'V\u00ec sao sai',syn:'\u0110\u1ed3ng ngh\u0129a'};
  var ORDER=['how','vi','el','syn'];

  function prep(e){
    if(e.dataset.bpx) return; e.dataset.bpx='1';
    var rows={};
    [].forEach.call(e.querySelectorAll(':scope > .row'),function(r){
      var lab=(r.querySelector('.lab')||{}).textContent||'';
      var k=/^D\u1ecbch/i.test(lab)?'vi':/C\u00e1ch gi\u1ea3i/i.test(lab)?'how':/Ph\u00e2n t\u00edch/i.test(lab)?'el':/\u0111\u1ed3ng ngh\u0129a/i.test(lab)?'syn':'';
      if(!k) return; rows[k]=r; r.classList.add('r-c'); r.dataset.k=k;
    });
    var bar=document.createElement('div'); bar.className='xchips';
    ORDER.forEach(function(k){ if(!rows[k]) return;
      var b=document.createElement('button'); b.type='button'; b.dataset.k=k;
      var cnt=k==='syn'?rows[k].querySelectorAll('.sy').length:0;
      b.textContent=(k==='el'&&!rows.how?'Ph\u00e2n t\u00edch':NAME[k])+(cnt?' \u00b7 '+cnt:'');
      b.onclick=function(){ var on=!rows[k].classList.contains('open'); rows[k].classList.toggle('open',on); b.classList.toggle('on',on); };
      bar.appendChild(b);
    });
    var v=e.querySelector('.verdict'); if(v) v.after(bar); else e.prepend(bar);
    e._rows=rows; e._bar=bar;
  }
  function open(e,k,on){ var r=e._rows&&e._rows[k]; if(!r) return; r.classList.toggle('open',on); var b=e._bar.querySelector('[data-k="'+k+'"]'); if(b) b.classList.toggle('on',on); }
  function defaults(e){
    if(e.dataset.bpd) return; e.dataset.bpd='1'; prep(e);
    var n=e.id.slice(1), a=(st.ans||{})[n], ok=a&&a===KEY[n];
    // l\u00e0m sai / b\u1ecf tr\u1ed1ng / xem \u0111\u00e1p \u00e1n: m\u1edf s\u1eb5n C\u00e1ch gi\u1ea3i (ho\u1eb7c Ph\u00e2n t\u00edch n\u1ebfu \u0111\u1ec1 ch\u01b0a c\u00f3 c\u00e1ch gi\u1ea3i)
    if(!ok) open(e, e._rows.how?'how':'el', true);
  }
  [].forEach.call(document.querySelectorAll('.exp'),prep);
  [].forEach.call(document.querySelectorAll('.exp.on'),defaults);
  new MutationObserver(function(ms){ ms.forEach(function(m){ var t=m.target; if(t.classList&&t.classList.contains('exp')&&t.classList.contains('on')){ if(!t.dataset.bpd&&window.bpMarkDay) window.bpMarkDay(); defaults(t); } }); })
    .observe(document.querySelector('main')||document.body,{subtree:true,attributes:true,attributeFilter:['class']});

  /* \u0111\u1ea7u trang g\u1ecdn: n\u00fat ph\u1ee5 v\u00e0o "\u22ef Th\u00eam" */
  var hd=document.querySelector('header'), stt=hd&&hd.querySelector('.stats');
  if(stt){
    [hd.querySelector('#reveal'),hd.querySelector('button[onclick="reset()"]'),hd.querySelector('button[onclick="window.print()"]'),hd.querySelector('.ordp')]
      .forEach(function(x){ if(x) x.classList.add('bp-sec'); });
    var m=document.createElement('button'); m.type='button'; m.className='btn'; m.id='bpMore'; m.textContent='\u22ef Th\u00eam';
    m.onclick=function(){ var on=hd.classList.toggle('bp-more'); m.textContent=on?'\u2715 Thu g\u1ecdn':'\u22ef Th\u00eam'; };
    stt.appendChild(m);
  }

  /* mini-quiz: ph\u01b0\u01a1ng \u00e1n nhi\u1ec5u kh\u00f3 h\u01a1n */
  if(typeof window.quizNew==='function' && typeof window.synAll==='function'){
    var D=G('D')||[]; var partOf={};
    D.forEach(function(p,i){ (p.qs||[]).forEach(function(q){ partOf[q.n]=p.id||i; }); });
    var low=function(s){ return String(s).toLowerCase().trim(); };
    var sh=function(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i]; a[i]=a[j]; a[j]=t; } return a; };
    var pos=function(p){ p=low(p).replace(/[^a-z ]/g,''); return /phr|phrase|idiom|c\u1ee5m/.test(p)?'phr':p.split(' ')[0]; };
    var wc=function(s){ return String(s).trim().split(/\s+/).length; };
    window.quizNew=function(){
      var L=window.synAll().filter(function(x){ return x.s&&x.s.length; });
      var pick=sh(L).slice(0,Math.min(10,L.length)), score=0, done=0, box=document.getElementById('qzbox'); if(!box) return;
      box.innerHTML=pick.map(function(x,i){
        var right=sh(x.s)[0], mine=new Set([low(x.w)].concat(x.s.map(low)));
        var cands=[];
        L.forEach(function(y){
          if(low(y.w)===low(x.w)) return;
          var ys=[y.w].concat(y.s);
          if(ys.some(function(z){ return mine.has(low(z)); })) return; // y c\u00f3 th\u1ec3 c\u00f9ng ngh\u0129a v\u1edbi x \u2192 b\u1ecf
          ys.forEach(function(z){
            var sc=Math.random()*1.5;
            if(pos(y.p)===pos(x.p)) sc+=4;
            if(partOf[y.n]===partOf[x.n]) sc+=2.5;
            if(wc(z)===wc(right)) sc+=2;
            var d=Math.abs(String(z).length-String(right).length); sc+=d<=2?1.5:d<=4?.7:0;
            cands.push({z:z,sc:sc});
          });
        });
        cands.sort(function(a,b){ return b.sc-a.sc; });
        var ds=[], seen=new Set([low(right)]);
        for(var k=0;k<cands.length&&ds.length<3;k++){ var z=cands[k].z; if(seen.has(low(z))||mine.has(low(z))) continue; seen.add(low(z)); ds.push(z); }
        var opts=sh([right].concat(ds));
        return '<div class="qz" data-r="'+encodeURIComponent(right)+'"><div class="qq">'+(i+1)+'. T\u1eeb g\u1ea7n ngh\u0129a nh\u1ea5t v\u1edbi <b>'+x.w+'</b> <i>('+x.p+')</i>?</div><div class="qo">'+
          opts.map(function(o){ return '<button data-o="'+encodeURIComponent(o)+'">'+o+'</button>'; }).join('')+
          '</div><div class="ex">\u2714 <b>'+x.w+'</b> = '+x.m+' \u00b7 \u0111\u1ed3ng ngh\u0129a: '+x.s.join(', ')+' <span style="color:var(--mute)">(C\u00e2u '+x.n+')</span></div></div>';
      }).join('');
      var sc=document.getElementById('qzsc'); if(sc) sc.textContent='\u0110i\u1ec3m: 0/'+pick.length;
      [].forEach.call(box.querySelectorAll('.qz'),function(q){ [].forEach.call(q.querySelectorAll('button'),function(b){ b.onclick=function(){
        if(q.classList.contains('done')) return; q.classList.add('done'); done++;
        var ok=b.dataset.o===q.dataset.r; if(ok) score++; b.classList.add(ok?'ok':'no');
        [].forEach.call(q.querySelectorAll('button'),function(x){ if(x.dataset.o===q.dataset.r) x.classList.add('ok'); });
        if(sc) sc.textContent='\u0110i\u1ec3m: '+score+'/'+pick.length+(done===pick.length?(score>=8?' \u00b7 Xu\u1ea5t s\u1eafc! \ud83c\udf89':score>=5?' \u00b7 Kh\u00e1 t\u1ed1t \ud83d\udc4d':' \u00b7 \u00d4n l\u1ea1i b\u1ea3ng b\u00ean d\u01b0\u1edbi nh\u00e9 \ud83d\udcaa'):'');
      }; }); });
    };
    var qn=document.getElementById('qznew'); if(qn) qn.onclick=window.quizNew;
  }
}

/* ================= TRANG L\u1ed8 TR\u00ccNH ================= */
function road(){
  var isRoad=/(^|\/)(index\.html)?$/.test(location.pathname) && /L\u1ed9 tr\u00ecnh/i.test(document.title);
  if(!isRoad) return;
  /* Tu\u1ea7n 6 c\u00f2n T\u1ebft (m\u00f9ng 3 \u2192 m\u00f9ng 9) */
  var tagTet=function(){
    var all=document.querySelectorAll('h1,h2,h3,h4,b,strong,div,span,p');
    for(var i=0;i<all.length;i++){ var el=all[i];
      if(el.children.length===0 && /^\u0110\u1ec1 04 \u00b7 c\u1ea5u tr\u00fac 2026/.test(el.textContent.trim()) && !el.parentNode.querySelector('.tetnote')){
        var n=document.createElement('span'); n.className='tetnote';
        n.textContent='\ud83e\udde7 Tu\u1ea7n n\u00e0y v\u1eabn c\u00f2n T\u1ebft (m\u00f9ng 3 \u2192 m\u00f9ng 9): b\u1eaft \u0111\u1ea7u \u0110\u1ec1 04 t\u1eeb m\u00f9ng 6 (11/02); ch\u01b0a k\u1ecbp bu\u1ed5i 3 th\u00ec d\u1eddi sang \u0111\u1ea7u tu\u1ea7n 7.';
        el.after(n);
      }
    }
  };
  tagTet(); new MutationObserver(function(){ clearTimeout(tagTet._t); tagTet._t=setTimeout(tagTet,150); }).observe(document.body,{childList:true,subtree:true});
}

ready(function(){ try{ exam(); }catch(e){ console.warn('bp-patch exam',e); } try{ road(); }catch(e){ console.warn('bp-patch road',e); } });
})();

/* ================= TRANG CH\u1ee6 KI\u1ec2U L\u1edaP 10: H\u00f4m nay h\u1ecdc g\u00ec \u00b7 chu\u1ed7i ng\u00e0y \u00b7 l\u1ed1i t\u1eaft \u00b7 thanh tab \u00b7 nh\u1ecbp h\u1ecdc ================= */
(function(){
if(window.__bpHome) return; window.__bpHome=1;
var LS={get:function(k,d){ try{ var v=JSON.parse(localStorage.getItem(k)||'null'); return v==null?d:v; }catch(e){ return d; } }, set:function(k,v){ try{ localStorage.setItem(k,JSON.stringify(v)); }catch(e){} }};
var fmt=function(d){ return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2); };
function markDay(){ var a=LS.get('bp_days',[]), t=fmt(new Date()); if(a[a.length-1]!==t){ a.push(t); LS.set('bp_days',a.slice(-200)); } }
window.bpMarkDay=markDay;
function streak(){ var s=new Set(LS.get('bp_days',[])), d=new Date(), n=0; if(!s.has(fmt(d))) d.setDate(d.getDate()-1); while(s.has(fmt(d))){ n++; d.setDate(d.getDate()-1); } return n; }
function weekCount(){ var s=new Set(LS.get('bp_days',[])), d=new Date(), dow=(d.getDay()+6)%7, n=0; for(var i=0;i<=dow;i++){ var x=new Date(d); x.setDate(d.getDate()-i); if(s.has(fmt(x))) n++; } return n; }
function best(){ var a=LS.get('bp_days',[]).slice().sort(), b=0, c=0, prev=null; a.forEach(function(t){ var d=new Date(t+'T12:00:00'); c=(prev&&Math.round((d-prev)/864e5)===1)?c+1:1; b=Math.max(b,c); prev=d; }); return b; }
var esc=function(s){ return String(s).replace(/[&<>"]/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); };
var path=location.pathname, isRoad=/(^|\/)(index\.html)?$/.test(path), page=(path.split('/').pop()||'index.html');

/* c\u00e1c trang h\u1ecdc kh\u00e1c: ghi "trang v\u1eeba h\u1ecdc" + t\u00ednh ng\u00e0y h\u1ecdc sau 30 gi\u00e2y */
if(!isRoad && !/quan-ly|gioi-thieu/.test(page)){
  var ready0=function(){ var t=(document.title||page).split(/[\u2013|\u00b7-]/)[0].trim();
    var m=page.match(/^de-(\d\d)\.html/); if(m) t='\u0110\u1ec1 '+m[1];
    LS.set('bp_last',{h:page+(location.hash||''),t:t,at:Date.now()});
    if(!m) setTimeout(markDay,30000); };
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',ready0); else ready0();
  return;
}

var GG=function(n){ try{ return eval(n); }catch(e){ return undefined; } };
function home(){
  var G=GG;
  var WEEKS=G('WEEKS'), DE=G('DE'), NW=G('NW');
  if(!WEEKS||!DE||!document.getElementById('weekBox')) return;
  var state=function(){ return G('state')||{}; }, currentWeek=G('currentWeek'), wkDone=G('wkDone'), score=G('score'), setSel=G('setSel');
  document.body.classList.add('bph');
  var START=new Date('2027-01-04T00:00:00+07:00').getTime();
  var W0=[['\u0110\u1ecdc S\u1ed5 tay 6 d\u1ea1ng \u0111\u1ec1 \u2013 m\u1ed7i ng\u00e0y 1 d\u1ea1ng','so-tay.html'],['Luy\u1ec7n theo d\u1ea1ng: 1 b\u1ed9 / ng\u00e0y, b\u1eaft \u0111\u1ea7u t\u1eeb d\u1ea1ng em th\u1ea5y kh\u00f3','luyen-dang.html'],['15 th\u1ebb t\u1eeb v\u1ef1ng ch\u1ee7 \u0111\u1ec1 m\u1ed7i ng\u00e0y','tu-vung-chu-de.html'],['1 b\u00e0i \u0111\u1ecdc nhanh B1 m\u1ed7i ng\u00e0y (5 ph\u00fat)','doc-nhanh.html#B1'],['H\u1ecdc 6 b\u00e0i Ng\u1eef ph\u00e1p \u0111\u1ec1 S\u1edf \u2013 m\u1ed7i tu\u1ea7n 2 b\u00e0i','ngu-phap.html']];
  var old=document.querySelector('.w0'); if(old) old.remove();

  /* nh\u1ecbp h\u1ecdc & \u0111i\u1ec3m \u0111\u1ea1t */
  var speed=function(){ return LS.get('bp_speed',null); };
  var target=function(n){ var lv=(DE[n]||{}).lv||'', b=/si\u00eau kh\u00f3/.test(lv)?6.5:(n==='23'||n==='24')?8.5:/S\u1edf/.test(lv)?8:/^C1/.test(lv)?7.5:7; return speed()==='nhe'?b-1.5:b; };
  var pt=function(x){ return String(x).replace('.',','); };
  var sc10=function(r){ return r.right/4; };

  var host=document.querySelector('main')||document.body;
  var sec=document.createElement('section'); sec.className='bpt'; sec.id='bpToday'; host.prepend(sec);
  var tiles=document.createElement('nav'); tiles.className='bptiles'; sec.after(tiles);
  var mapSec=document.getElementById('map')&&document.getElementById('map').closest('section');
  var boardSec=document.getElementById('board')&&document.getElementById('board').closest('section');
  if(mapSec&&!mapSec.id) mapSec.id='bpMap'; if(boardSec&&!boardSec.id) boardSec.id='bpBoard';
  var T=[['\ud83d\uddd3','L\u1ed9 tr\u00ecnh','#'+(mapSec?mapSec.id:'map')],['\ud83d\udcca','B\u1ea3ng \u0111i\u1ec3m','#'+(boardSec?boardSec.id:'board')],['\ud83d\udd01','S\u1ed5 l\u1ed7i sai','on-tap.html'],['\ud83d\udcd2','S\u1ed5 tay','so-tay.html'],['\ud83c\udfaf','Luy\u1ec7n d\u1ea1ng','luyen-dang.html'],['\ud83e\udde9','Ng\u1eef ph\u00e1p','ngu-phap.html'],['Aa','T\u1eeb v\u1ef1ng','tu-vung-chu-de.html'],['\u26a1','\u0110\u1ecdc nhanh','doc-nhanh.html'],['\ud83d\udd24','Paraphrase','paraphrase.html'],['\ud83d\udcac','H\u1ecfi c\u00f4','https://zalo.me/0779693605']];
  tiles.innerHTML=T.map(function(t){ return '<a href="'+t[2]+'"'+(/^http/.test(t[2])?' target="_blank" rel="noopener"':'')+'><i>'+t[0]+'</i>'+t[1]+'</a>'; }).join('');
  var nav=document.createElement('nav'); nav.className='bpnav';
  nav.innerHTML='<a href="#bpToday"><b>\ud83c\udfe0</b>H\u00f4m nay</a><a href="#'+(mapSec?mapSec.id:'map')+'"><b>\ud83d\uddd3</b>L\u1ed9 tr\u00ecnh</a><a href="#'+(boardSec?boardSec.id:'board')+'"><b>\ud83d\udcca</b>B\u1ea3ng \u0111i\u1ec3m</a><a href="on-tap.html"><b>\ud83d\udd01</b>S\u1ed5 l\u1ed7i sai</a>';
  document.body.appendChild(nav);

  function linkOf(L){ if(!L||L.soon) return null; return L.page?L.page+'.html'+(L.hash||''):'de-'+L.t+'.html'; }
  function render(){
    var st=state(), sk=streak(), wc=weekCount(), last=LS.get('bp_last',null), sp=speed();
    var pre=Date.now()<START && !Object.keys(st).some(function(k){ return st[k]&&/^w1-/.test(k); });
    var h='', tasks=[], prog=[0,1], title, meta, cur;
    if(pre){
      var dn=LS.get('bp_w0',{}), days=Math.ceil((START-Date.now())/864e5);
      title='Tu\u1ea7n 0 \u00b7 Kh\u1edfi \u0111\u1ed9ng'; meta='C\u00f2n '+days+' ng\u00e0y n\u1eefa v\u00e0o Tu\u1ea7n 1 (04/01) \u00b7 m\u1ed7i ng\u00e0y 15\u201320 ph\u00fat \u00b7 \u0110\u1ec1 01 \u0111\u1ec3 d\u00e0nh Tu\u1ea7n 1';
      prog=[W0.filter(function(_,i){ return dn[i]; }).length, W0.length];
      tasks=W0.map(function(it,i){ return {t:it[0],h:it[1],d:!!dn[i],i:i}; });
    } else {
      cur=currentWeek(); var wk=WEEKS[cur-1]; prog=wkDone(wk);
      var m=(wk.focus||'').match(/\ud83d\udcc5\s*([^\u00b7]+?)\s*\u00b7/);
      title='Tu\u1ea7n '+cur+' \u00b7 '+wk.title;
      meta=(m?m[1]+' \u00b7 ':'')+(wk.tests.length?wk.tests.map(function(n){ return '\u0110\u1ec1 '+n+' '+DE[n].lv; }).join(' \u00b7 '):(wk.label||'Kh\u00f4ng l\u00e0m \u0111\u1ec1 m\u1edbi'));
      wk.sessions.forEach(function(s,bi){ s.forEach(function(t,ti){ var id='w'+cur+'-b'+(bi+1)+'-'+ti; if(!st[id]) tasks.push({t:t[0],h:linkOf(t[2]),b:bi+1}); }); });
      tasks=tasks.slice(0,3);
    }
    var pct=prog[1]?Math.round(prog[0]/prog[1]*100):0;
    h+='<div class="bp-scene"><span class="bp-fire" title="K\u1ec9 l\u1ee5c '+best()+' ng\u00e0y">\ud83d\udd25 '+(sk?sk+' ng\u00e0y':'B\u1eaft \u0111\u1ea7u chu\u1ed7i')+'</span></div><div class="bp-in">';
    h+='<div class="bp-ey">H\u00f4m nay h\u1ecdc g\u00ec?</div><h2>'+esc(title)+'</h2><div class="bp-m">'+esc(meta)+'</div>';
    h+='<div class="bp-bar"><i style="width:'+pct+'%"></i></div><div class="bp-m">Em \u0111\u00e3 xong '+prog[0]+'/'+prog[1]+' nhi\u1ec7m v\u1ee5 '+(pre?'c\u1ee7a Tu\u1ea7n 0':'c\u1ee7a tu\u1ea7n n\u00e0y')+'. Tu\u1ea7n n\u00e0y em h\u1ecdc '+wc+'/7 ng\u00e0y.</div>';
    if(!pre){ var wk2=WEEKS[cur-1], chips=wk2.tests.map(function(n){ var r=score(n), tg=target(n); if(!r||r.done<40) return '<span class="bp-tg">\ud83c\udfaf \u0110\u1ec1 '+n+': \u0111\u1ea1t t\u1eeb '+pt(tg)+' \u0111i\u1ec3m</span>'; var ok=sc10(r)>=tg; return '<span class="bp-tg '+(ok?'ok':'no')+'">'+(ok?'\u2713 ':'')+'\u0110\u1ec1 '+n+': '+pt(sc10(r))+' / m\u1ee5c ti\u00eau '+pt(tg)+'</span>'; }).join(''); if(chips) h+='<div class="bp-tgs">'+chips+'</div>'; }
    h+='<div class="bp-tasks">'+(tasks.length?tasks.map(function(t){
      if(pre) return '<label class="bp-tk'+(t.d?' bp-d':'')+'"><input type="checkbox" data-w0="'+t.i+'"'+(t.d?' checked':'')+'><span>'+esc(t.t)+'</span><a href="'+t.h+'">M\u1edf \u2192</a></label>';
      return t.h?'<a class="bp-tk bp-go" href="'+t.h+'"><b>\u25b6</b><span>'+esc(t.t)+'<small>Bu\u1ed5i '+t.b+'</small></span></a>':'<button class="bp-tk bp-go" type="button" data-open="1"><b>\u25b6</b><span>'+esc(t.t)+'<small>Bu\u1ed5i '+t.b+' \u00b7 b\u1ea5m \u0111\u1ec3 tick khi xong</small></span></button>';
    }).join(''):'<div class="bp-m">\ud83c\udf89 Xong h\u1ebft nhi\u1ec7m v\u1ee5 tu\u1ea7n n\u00e0y \u2013 sang tu\u1ea7n sau th\u00f4i!</div>')+'</div>';
    h+='<div class="bp-row">'+(pre?'<button class="bp-btn" type="button" data-w1="1">\ud83d\udc40 Xem tr\u01b0\u1edbc Tu\u1ea7n 1</button>':'<button class="bp-btn" type="button" data-open="1">\ud83d\udccb Xem nhi\u1ec7m v\u1ee5 tu\u1ea7n n\u00e0y</button>')+
      (last&&last.h?'<a class="bp-btn" href="'+esc(last.h)+'">\u21bb Ti\u1ebfp t\u1ee5c: '+esc(last.t)+'</a>':'')+'</div>';
    var r1=score('01'), sug=(!sp && r1 && r1.done>=40 && sc10(r1)<6.5)?'<div class="bp-sug">\u0110\u1ec1 01 em \u0111\u01b0\u1ee3c '+pt(sc10(r1))+' \u0111i\u1ec3m \u2192 c\u00f4 g\u1ee3i \u00fd ch\u1ecdn <b>nh\u1ecbp Nh\u1eb9</b> \u0111\u1ec3 gi\u1eef s\u1ee9c t\u1edbi ng\u00e0y thi.</div>':'';
    h+='<div class="bp-spd"><span>Nh\u1ecbp h\u1ecdc:</span><button type="button" data-sp="chuan" class="'+(sp!=='nhe'?'on':'')+'">Chu\u1ea9n</button><button type="button" data-sp="nhe" class="'+(sp==='nhe'?'on':'')+'">Nh\u1eb9 \u00b7 B1+</button><small>'+(sp==='nhe'?'Tu\u1ea7n 2 \u0111\u1ec1: \u0111\u1ec1 th\u1ee9 hai l\u00e0 t\u00f9y ch\u1ecdn \u00b7 \u0110\u1ec1 16\u201317 t\u00f9y ch\u1ecdn \u00b7 m\u1ee5c ti\u00eau \u0111i\u1ec3m th\u1ea5p h\u01a1n 1,5':'\u0110\u1ee7 24 \u0111\u1ec1 theo l\u1ecbch \u00b7 m\u1ee5c ti\u00eau \u0111i\u1ec3m c\u1ee7a l\u1ed9 tr\u00ecnh')+'</small></div>'+sug;
    h+='</div>';
    sec.innerHTML=h;
    [].forEach.call(sec.querySelectorAll('[data-open]'),function(b){ b.onclick=function(){ setSel(cur,true); }; });
    var w1=sec.querySelector('[data-w1]'); if(w1) w1.onclick=function(){ setSel(1,true); };
    [].forEach.call(sec.querySelectorAll('[data-sp]'),function(b){ b.onclick=function(){ LS.set('bp_speed',b.dataset.sp); render(); var rw=window.renderWeek; if(rw) rw(); }; });
    [].forEach.call(sec.querySelectorAll('[data-w0]'),function(c){ c.onchange=function(){ var dn=LS.get('bp_w0',{}); dn[c.dataset.w0]=c.checked?1:0; LS.set('bp_w0',dn); if(c.checked) markDay(); render(); }; });
  }
  /* trang tu\u1ea7n: \u0111i\u1ec3m \u0111\u1ea1t + nh\u1ecbp Nh\u1eb9 */
  function decorate(){
    var box=document.getElementById('weekBox'); if(!box) return; var art=box.querySelector('.week'); if(!art) return;
    var w=+(art.id||'').replace('week-',''), wk=WEEKS[w-1]; if(!wk) return;
    var mt=art.querySelector('.wk-title .meta');
    if(mt&&!mt.querySelector('.bp-tgw')) wk.tests.forEach(function(n){ var s=document.createElement('span'); s.className='bp-tgw'; s.innerHTML='\ud83c\udfaf \u0110\u1ea1t t\u1eeb <b>'+pt(target(n))+'</b>'; mt.appendChild(s); });
    if(speed()==='nhe' && wk.tests.length===2 && !art.querySelector('.bp-nhe')){
      var opt=(wk.w===20)?wk.tests:[wk.tests[1]];
      var f=art.querySelector('.focus'); var n=document.createElement('div'); n.className='bp-nhe';
      n.innerHTML=wk.w===20?'\ud83c\udf31 <b>Nh\u1ecbp Nh\u1eb9:</b> \u0110\u1ec1 16\u201317 si\u00eau kh\u00f3 l\u00e0 <b>t\u00f9y ch\u1ecdn</b>. Thay b\u1eb1ng: l\u00e0m l\u1ea1i 1 \u0111\u1ec1 ki\u1ec3u S\u1edf em \u0111i\u1ec3m th\u1ea5p nh\u1ea5t \u1edf ch\u1ebf \u0111\u1ed9 Thi th\u1eadt.':'\ud83c\udf31 <b>Nh\u1ecbp Nh\u1eb9:</b> tu\u1ea7n n\u00e0y ch\u1ec9 c\u1ea7n l\u00e0m k\u1ef9 <b>\u0110\u1ec1 '+wk.tests[0]+'</b>. \u0110\u1ec1 '+wk.tests[1]+' l\u00e0 <b>t\u00f9y ch\u1ecdn</b> \u2013 c\u00f2n s\u1ee9c th\u00ec l\u00e0m, kh\u00f4ng th\u00ec tick b\u1ecf qua.';
      if(f) f.after(n);
      [].forEach.call(art.querySelectorAll('.task'),function(t){ var txt=t.textContent; if(opt.some(function(o){ return new RegExp('\u0110\u1ec1 '+o+'(?!\\d)').test(txt); })&&!t.querySelector('.bp-opt')){ var s=document.createElement('span'); s.className='bp-opt'; s.textContent='T\u00f9y ch\u1ecdn'; var lb=t.querySelector('label'); if(lb) lb.appendChild(s); } });
    }
  }
  var rw=window.renderWeek; if(typeof rw==='function') window.renderWeek=function(){ rw.apply(this,arguments); try{ decorate(); }catch(e){} };
  var us=window.updateSummary; if(typeof us==='function') window.updateSummary=function(){ us.apply(this,arguments); try{ render(); }catch(e){} };
  document.addEventListener('change',function(e){ if(/^w\d+-b\d-\d+$/.test(e.target.id||'')&&e.target.checked) markDay(); });
  render(); decorate();
  window.addEventListener('pageshow',function(){ try{ render(); }catch(e){} });
}
var go=function(){ try{ home(); }catch(e){ console.warn('bp-home',e); } };
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',go); else go();
})();
