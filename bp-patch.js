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
  new MutationObserver(function(ms){ ms.forEach(function(m){ var t=m.target; if(t.classList&&t.classList.contains('exp')&&t.classList.contains('on')) defaults(t); }); })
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
  /* Tu\u1ea7n 0 \u2013 ch\u1ec9 hi\u1ec7n tr\u01b0\u1edbc ng\u00e0y b\u1eaft \u0111\u1ea7u */
  var start=new Date('2027-01-04T00:00:00+07:00').getTime();
  var hide=false; try{ hide=localStorage.getItem('bp_w0_hide')==='1'; }catch(e){}
  if(Date.now()<start && !hide && !document.querySelector('.w0')){
    var ITEMS=[
      ['\u0110\u1ecdc S\u1ed5 tay 6 d\u1ea1ng \u0111\u1ec1 \u2013 m\u1ed7i ng\u00e0y 1 d\u1ea1ng','so-tay.html','M\u1edf s\u1ed5 tay'],
      ['Luy\u1ec7n theo d\u1ea1ng: 1 b\u1ed9 / ng\u00e0y, b\u1eaft \u0111\u1ea7u t\u1eeb d\u1ea1ng em th\u1ea5y kh\u00f3','luyen-dang.html','Luy\u1ec7n d\u1ea1ng'],
      ['15 th\u1ebb t\u1eeb v\u1ef1ng ch\u1ee7 \u0111\u1ec1 m\u1ed7i ng\u00e0y','tu-vung-chu-de.html','Th\u1ebb t\u1eeb'],
      ['1 b\u00e0i \u0111\u1ecdc nhanh B1 m\u1ed7i ng\u00e0y (5 ph\u00fat)','doc-nhanh.html#B1','\u0110\u1ecdc nhanh'],
      ['H\u1ecdc 6 b\u00e0i Ng\u1eef ph\u00e1p \u0111\u1ec1 S\u1edf \u2013 m\u1ed7i tu\u1ea7n 2 b\u00e0i','ngu-phap.html','Ng\u1eef ph\u00e1p']
    ];
    var done={}; try{ done=JSON.parse(localStorage.getItem('bp_w0')||'{}'); }catch(e){}
    var days=Math.ceil((start-Date.now())/864e5);
    var c=document.createElement('section'); c.className='w0';
    c.innerHTML='<button class="x" type="button" title="\u1ea8n">\u1ea8n \u2715</button><h3>\ud83d\ude80 Tu\u1ea7n 0 \u00b7 Kh\u1edfi \u0111\u1ed9ng (\u0111\u1ebfn 03/01/2027)</h3>'+
      '<p>C\u00f2n <b>'+days+' ng\u00e0y</b> n\u1eefa l\u1ed9 tr\u00ecnh ch\u00ednh m\u1edbi b\u1eaft \u0111\u1ea7u. Trong l\u00fac ch\u1edd, m\u1ed7i ng\u00e0y d\u00e0nh 15\u201320 ph\u00fat cho c\u00e1c vi\u1ec7c d\u01b0\u1edbi \u0111\u00e2y. <b>\u0110\u1ec1 01 \u0111\u1ec3 d\u00e0nh tu\u1ea7n 1</b> \u0111\u1ec3 \u0111o \u0111i\u1ec3m xu\u1ea5t ph\u00e1t cho ch\u00ednh x\u00e1c.</p><ul>'+
      ITEMS.map(function(it,i){ return '<li class="'+(done[i]?'d':'')+'"><input type="checkbox" data-i="'+i+'"'+(done[i]?' checked':'')+'><span>'+it[0]+'</span><a href="'+it[1]+'">'+it[2]+' \u2192</a></li>'; }).join('')+'</ul>';
    var host=document.querySelector('main')||document.body;
    var after=host.querySelector('header,.hero');
    if(after&&after.parentNode===host) after.after(c); else host.prepend(c);
    [].forEach.call(c.querySelectorAll('input'),function(inp){ inp.onchange=function(){ done[inp.dataset.i]=inp.checked?1:0; inp.parentNode.classList.toggle('d',inp.checked); try{ localStorage.setItem('bp_w0',JSON.stringify(done)); }catch(e){} }; });
    c.querySelector('.x').onclick=function(){ c.remove(); try{ localStorage.setItem('bp_w0_hide','1'); }catch(e){} };
  }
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
