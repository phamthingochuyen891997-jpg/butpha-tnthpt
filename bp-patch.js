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
  /* c\u00e2u ch\u1ee9a ch\u1ed7 tr\u1ed1ng hi\u1ec7n ngay tr\u00ean \u0111\u00e1p \u00e1n (ki\u1ec3u l\u1edbp 10) */
  var Dd=G('D')||[], QQ={}; Dd.forEach(function(p){ (p.qs||[]).forEach(function(q){ QQ[q.n]=q; }); });
  var escH=function(t){ return String(t).replace(/[&<>]/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;'}[c]; }); };
  function ctxAll(){
    [].forEach.call(document.querySelectorAll('.q[id^="q"]'),function(card){
      if(card.dataset.ctx) return; card.dataset.ctx='1';
      var n=card.id.slice(1), b=null;
      [].forEach.call(document.querySelectorAll('.blank[data-q="'+n+'"]'),function(x){ if(!b&&!x.closest('.q,.bp-ctx')) b=x; });
      if(!b) return;
      var stem=card.querySelector('.qstem'), q=QQ[n]; if(q&&q.stem&&q.stem.indexOf('('+n+')')<0) return;
      var blk=b.parentElement; while(blk&&getComputedStyle(blk).display==='inline') blk=blk.parentElement; if(!blk) return;
      var cl=blk.cloneNode(true), bb=cl.querySelector('.blank[data-q="'+n+'"]'); if(!bb) return; bb.textContent='\u0001';
      [].forEach.call(cl.querySelectorAll('.blank'),function(x){ if(x!==bb) x.textContent=x.textContent.trim()+' ____'; });
      var t=cl.textContent.replace(/\s+/g,' ').trim(), i=t.indexOf('\u0001'); if(i<0) return;
      var isEnd=function(k){ return /[.!?]/.test(t[k])&&(k+1>=t.length||/\s/.test(t[k+1])); };
      var a=i; while(a>0&&!isEnd(a-1)) a--; var e=i+1; while(e<t.length&&!isEnd(e)) e++; if(e<t.length) e++;
      var core=(t.slice(a,i)+t.slice(i+1,e)).replace(/[_\s.,!?"\u201c\u201d()0-9]+/g,'');
      if(core.length<20&&a>1){ var a2=a-1; while(a2>0&&/\s/.test(t[a2-1])) a2--; a2--; while(a2>0&&!isEnd(a2-1)) a2--; a=Math.max(0,a2); }
      var before=t.slice(a,i).trim(), after=t.slice(i+1,e).trim();
      var box=document.createElement('div'); box.className='bp-ctx';
      box.innerHTML='<i>\ud83d\udcd6</i><span>'+escH(before)+(before?' ':'')+'<mark class="bp-bl">('+n+') ____</mark>'+(/^[.,!?;:]/.test(after)||!after?'':' ')+escH(after)+'</span>';
      var qh=card.querySelector('.qh'); if(qh) qh.after(box); else card.prepend(box);
      card._ctx=box;
    });
  }
  function fillCtx(n){ var card=document.getElementById('q'+n), q=QQ[n]; if(!card||!card._ctx||!q) return; var m=card._ctx.querySelector('.bp-bl'); if(!m||m.classList.contains('ok')) return;
    var o=(q.opts||[]).filter(function(x){ return x.l===q.ans; })[0]; if(!o) return; var tmp=document.createElement('div'); tmp.innerHTML=o.t; m.textContent=tmp.textContent; m.classList.add('ok'); m.title='\u0110\u00e1p \u00e1n \u0111\u00fang ('+q.ans+')'; }
  try{ ctxAll(); }catch(x){}

  function open(e,k,on){ var r=e._rows&&e._rows[k]; if(!r) return; r.classList.toggle('open',on); var b=e._bar.querySelector('[data-k="'+k+'"]'); if(b) b.classList.toggle('on',on); }
  function defaults(e){
    if(e.dataset.bpd) return; e.dataset.bpd='1'; prep(e);
    var n=e.id.slice(1), a=(st.ans||{})[n], ok=a&&a===KEY[n]; try{ fillCtx(n); }catch(x){}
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

/* ================= \u0110\u1ed2NG B\u1ed8 TI\u1ebeN \u0110\u1ed8 GI\u1eeeA C\u00c1C M\u00c1Y (bp12_state/{email}) ================= */
(function(){
if(window.__bpSync) return; window.__bpSync=1;
if(/quan-ly|gioi-thieu/.test(location.pathname)) return;
var SYNC=/^(btp22-roadmap-v1|btp12:name|bp_(?!rep_|sync|last|w0_hide)[a-z0-9_]+|de\d\d_mnh_(?!tab)[a-z0-9_]+)$/;
var S=Storage.prototype, oSet=S.setItem, oRem=S.removeItem, ls=window.localStorage;
var tsGet=function(){ try{ return JSON.parse(oGet('bp_sync_ts')||'{}'); }catch(e){ return {}; } };
var oGet=function(k){ return S.getItem.call(ls,k); };
var tsSet=function(m){ oSet.call(ls,'bp_sync_ts',JSON.stringify(m)); };
var timer=null, busy=false, again=false;
function touch(k){ var m=tsGet(); m[k]=Date.now(); tsSet(m); clearTimeout(timer); timer=setTimeout(push,4000); }
S.setItem=function(k,v){ oSet.call(this,k,v); if(this===ls && SYNC.test(k)) touch(k); };
S.removeItem=function(k){ oRem.call(this,k); if(this===ls && SYNC.test(k)) touch(k); };
var CFG={apiKey:"AIzaSyACo9wh9u1VZdBKh3cNVfdO7L3qZ_aOIsI",authDomain:"my-english-workspace-cf8d7.firebaseapp.com",projectId:"my-english-workspace-cf8d7",storageBucket:"my-english-workspace-cf8d7.firebasestorage.app",messagingSenderId:"989721870907",appId:"1:989721870907:web:e25d3c69a8e682d399d21e"};
var fbp=null;
window.bpFB=function(){ if(fbp) return fbp; var G="https://www.gstatic.com/firebasejs/10.12.2/";
  fbp=Promise.all([import(G+'firebase-app.js'),import(G+'firebase-auth.js'),import(G+'firebase-firestore.js')]).then(function(x){
    var A=x[0],U=x[1],F=x[2], app=A.getApps()[0]||A.initializeApp(CFG), auth=U.getAuth(app);
    var u=auth.currentUser; var wait=u?Promise.resolve(u):new Promise(function(r){ var un=U.onAuthStateChanged(auth,function(us){ un(); r(us); }); setTimeout(function(){ r(auth.currentUser); },8000); });
    return wait.then(function(user){ return {F:F,db:F.getFirestore(app),user:user,email:user&&user.email?user.email.toLowerCase():null}; });
  }); return fbp; };
var J=function(s){ try{ return JSON.parse(s); }catch(e){ return undefined; } };
function merge(k,lv,rv,lt,rt){
  if(lv===rv) return lv; if(lv==null) return rv; if(rv==null) return lv;
  var a=J(lv), b=J(rv), newer=(rt>lt)?rv:lv;
  if(/^bp_score_/.test(k)&&a&&b){ if((a.done||0)!==(b.done||0)) return (a.done||0)>(b.done||0)?lv:rv; return (b.t||0)>(a.t||0)?rv:lv; }
  if(k==='bp_days'&&Array.isArray(a)&&Array.isArray(b)){ return JSON.stringify(Array.from(new Set(a.concat(b))).sort().slice(-200)); }
  if(k==='bp_badges'&&a&&b&&typeof a==='object'){ var o={}; Object.keys(a).concat(Object.keys(b)).forEach(function(x){ o[x]=Math.min(a[x]||Infinity,b[x]||Infinity); }); return JSON.stringify(o); }
  if(a&&b&&typeof a==='object'&&typeof b==='object'&&!Array.isArray(a)&&!Array.isArray(b)){ var o2={}, old=rt>lt?a:b, nw=rt>lt?b:a; Object.keys(old).forEach(function(x){ o2[x]=old[x]; }); Object.keys(nw).forEach(function(x){ o2[x]=nw[x]; }); return JSON.stringify(o2); }
  return newer;
}
function collect(){ var d={}; for(var i=0;i<ls.length;i++){ var k=ls.key(i); if(SYNC.test(k)) d[k]=oGet(k); } return d; }
window.bpSyncState={ok:false,at:0,err:null};
function sync(pushOnly){
  if(busy){ again=true; return Promise.resolve(); } busy=true;
  return window.bpFB().then(function(f){
    if(!f.email) throw new Error('ch\u01b0a \u0111\u0103ng nh\u1eadp');
    var ref=f.F.doc(f.db,'bp12_state',f.email);
    return f.F.getDoc(ref).then(function(sn){
      var R=sn.exists()?sn.data():{}, rd=R.data||{}, rts=R.ts||{}, L=collect(), lts=tsGet(), out={}, ots={}, changed=[];
      var keys=Object.keys(rd).concat(Object.keys(L)).filter(function(k,i,a){ return a.indexOf(k)===i&&SYNC.test(k); });
      keys.forEach(function(k){ var lt=lts[k]||1, rt=rts[k]||0; if(L[k]==null&&lts[k]&&lts[k]>rt) return; var v=merge(k,L[k],rd[k],lt,rt); if(v==null) return; out[k]=v; ots[k]=Math.max(lt,rt); if(v!==L[k]){ oSet.call(ls,k,v); changed.push(k); } });
      var m=tsGet(); Object.keys(ots).forEach(function(k){ m[k]=ots[k]; }); tsSet(m);
      var same=Object.keys(out).length===Object.keys(rd).length&&Object.keys(out).every(function(k){ return out[k]===rd[k]; });
      var days=J(out.bp_days||'[]')||[];
      var p=same?Promise.resolve():f.F.setDoc(ref,{data:out,ts:ots,at:Date.now(),days:days.slice(-60),name:(J(out['btp12:name']||'""')||oGet('btp12:name')||'')});
      return p.then(function(){ window.bpSyncState={ok:true,at:Date.now(),err:null}; window.dispatchEvent(new CustomEvent('bp-synced',{detail:changed})); });
    });
  }).catch(function(e){ window.bpSyncState={ok:false,at:Date.now(),err:String(e&&(e.code||e.message)||e)}; window.dispatchEvent(new CustomEvent('bp-synced',{detail:[]})); })
  .then(function(){ busy=false; if(again){ again=false; return sync(); } });
}
function push(){ return sync(true); }
window.bpSync=sync;
setTimeout(sync,1200);
document.addEventListener('visibilitychange',function(){ if(document.visibilityState==='hidden'&&timer){ clearTimeout(timer); timer=null; push(); } if(document.visibilityState==='visible') sync(); });
/* trang \u0111\u1ec1: n\u1ebfu m\u00e1y kh\u00e1c v\u1eeba c\u1eadp nh\u1eadt \u0111\u00fang \u0111\u1ec1 n\u00e0y th\u00ec m\u1eddi t\u1ea3i l\u1ea1i */
window.addEventListener('bp-synced',function(e){ var m=location.pathname.match(/de-(\d\d)\.html/); if(!m) return;
  if((e.detail||[]).some(function(k){ return k.indexOf('de'+m[1]+'_')===0||k==='bp_score_'+m[1]; })){
    var b=document.createElement('div'); b.style.cssText='position:fixed;left:50%;top:10px;transform:translateX(-50%);z-index:99999;background:#36141F;color:#fff;padding:9px 14px;border-radius:999px;font:600 13px system-ui;box-shadow:0 6px 18px rgba(0,0,0,.3)';
    b.innerHTML='\u0110\u00e3 l\u1ea5y b\u00e0i l\u00e0m t\u1eeb m\u00e1y kh\u00e1c \u00b7 <a href="#" style="color:#FFD1E1">T\u1ea3i l\u1ea1i</a>'; b.querySelector('a').onclick=function(ev){ ev.preventDefault(); location.reload(); }; document.body.appendChild(b); } });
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
  var T=[['\ud83d\uddd3','L\u1ed9 tr\u00ecnh','#'+(mapSec?mapSec.id:'map')],['\ud83d\udcca','B\u1ea3ng \u0111i\u1ec3m','#'+(boardSec?boardSec.id:'board')],['\ud83d\udd01','S\u1ed5 l\u1ed7i sai','on-tap.html'],['\ud83d\udcd2','S\u1ed5 tay','so-tay.html'],['\ud83c\udfaf','Luy\u1ec7n d\u1ea1ng','luyen-dang.html'],['\ud83e\udde9','Ng\u1eef ph\u00e1p','ngu-phap.html'],['Aa','T\u1eeb v\u1ef1ng','tu-vung-chu-de.html'],['\u26a1','\u0110\u1ecdc nhanh','doc-nhanh.html'],['\ud83d\udd24','Paraphrase','paraphrase.html'],['\ud83c\udfc6','Thi \u0111ua','#bpRank'],['\ud83c\udf96','Huy hi\u1ec7u','#bpToday'],['\ud83d\udcac','H\u1ecfi c\u00f4','https://zalo.me/0779693605']];
  tiles.innerHTML=T.map(function(t){ return '<a href="'+t[2]+'"'+(/^http/.test(t[2])?' target="_blank" rel="noopener"':'')+'><i>'+t[0]+'</i>'+t[1]+'</a>'; }).join('');
  var nav=document.createElement('nav'); nav.className='bpnav';
  nav.innerHTML='<a href="#bpToday"><b>\ud83c\udfe0</b>H\u00f4m nay</a><a href="#'+(mapSec?mapSec.id:'map')+'"><b>\ud83d\uddd3</b>L\u1ed9 tr\u00ecnh</a><a class="bp-fab" href="#bpToday" aria-label="H\u1ecdc ti\u1ebfp"><b>+</b></a><a href="#bpProg"><b>\ud83d\udcc8</b>Ti\u1ebfn b\u1ed9</a><a href="#bpRank"><b>\ud83c\udfc6</b>Thi \u0111ua</a>';
  document.body.appendChild(nav);

  /* ---- Huy hi\u1ec7u ---- */
  var ORDER=G('ORDER')||[], gpDone=G('gpDone'), sotay=G('sotay'), jget=G('jget');
  function badgeList(){
    var sc=ORDER.map(function(n){ var r=score(n); return r&&r.done>=40?r:null; }).filter(Boolean), nd=sc.length, mx=Math.max.apply(null,[0].concat(sc.map(function(r){ return r.right/4; })));
    var byT=sc.slice().sort(function(a,b){ return (a.t||0)-(b.t||0); }), up=byT.some(function(r,i){ return i&&r.right-byT[i-1].right>=4; });
    var bs=best(), w0=LS.get('bp_w0',{}), w0n=Object.keys(w0).filter(function(k){ return w0[k]; }).length;
    var gp=['l1','l2','l3','l4','l5','l6'].filter(function(x){ try{ return gpDone(x); }catch(e){ return false; } }).length;
    var dn=LS.get('bp_docnhanh',{}), dnn=Object.keys(dn.best||{}).length, tv=Object.keys(LS.get('bp_tvcd',{})).length;
    var ot=LS.get('bp_ontap',{items:{}}), oi=Object.keys(ot.items||{}), clean=oi.length>=10&&oi.every(function(k){ return ot.items[k].cleared; });
    var phase=function(a,b){ for(var w=a;w<=b;w++){ var d=wkDone(WEEKS[w-1]); if(d[0]<d[1]) return false; } return true; };
    return [
      ['\ud83c\udfaf','\u0110\u1ec1 \u0111\u1ea7u ti\u00ean','L\u00e0m xong 1 \u0111\u1ec1',nd>=1],['\ud83d\udcda','Ch\u0103m l\u00e0m \u0111\u1ec1','Xong 5 \u0111\u1ec1',nd>=5],['\ud83c\udfc5','N\u1eeda ch\u1eb7ng','Xong 12 \u0111\u1ec1',nd>=12],['\ud83c\udfc6','Tr\u1ecdn b\u1ed9 24 \u0111\u1ec1','Xong c\u1ea3 24 \u0111\u1ec1',nd>=24],
      ['\u2b50','7 \u0111i\u1ec3m','M\u1ed9t \u0111\u1ec1 \u0111\u1ea1t t\u1eeb 7',mx>=7],['\ud83c\udf1f','8 \u0111i\u1ec3m','M\u1ed9t \u0111\u1ec1 \u0111\u1ea1t t\u1eeb 8',mx>=8],['\ud83d\udc8e','9 \u0111i\u1ec3m','M\u1ed9t \u0111\u1ec1 \u0111\u1ea1t t\u1eeb 9',mx>=9],['\ud83d\udcc8','B\u1ee9t ph\u00e1','\u0110\u1ec1 sau cao h\u01a1n \u0111\u1ec1 tr\u01b0\u1edbc 1 \u0111i\u1ec3m',up],
      ['\ud83d\udd25','3 ng\u00e0y li\u1ec1n','Chu\u1ed7i 3 ng\u00e0y h\u1ecdc',bs>=3],['\ud83d\udd25','7 ng\u00e0y li\u1ec1n','Chu\u1ed7i 7 ng\u00e0y h\u1ecdc',bs>=7],['\ud83d\udd25','14 ng\u00e0y li\u1ec1n','Chu\u1ed7i 14 ng\u00e0y h\u1ecdc',bs>=14],['\ud83d\udd25','30 ng\u00e0y li\u1ec1n','Chu\u1ed7i 30 ng\u00e0y h\u1ecdc',bs>=30],
      ['\ud83d\ude80','Kh\u1edfi \u0111\u1ed9ng','Xong 5 vi\u1ec7c Tu\u1ea7n 0',w0n>=5],['\ud83d\udcd2','Thu\u1ed9c s\u1ed5 tay','H\u1ecdc \u0111\u1ee7 6 ph\u1ea7n s\u1ed5 tay',(sotay&&sotay())>=6],['\ud83e\udde9','Ng\u1eef ph\u00e1p \u0111\u1ec1 S\u1edf','Xong 6 b\u00e0i ng\u1eef ph\u00e1p',gp>=6],['\u26a1','\u0110\u1ecdc nhanh','\u0110\u1ecdc 10 b\u00e0i',dnn>=10],
      ['Aa','100 t\u1eeb','H\u1ecdc 100 t\u1eeb ch\u1ee7 \u0111\u1ec1',tv>=100],['\ud83e\uddf9','S\u1ed5 s\u1ea1ch','S\u1eeda h\u1ebft \u2265 10 c\u00e2u sai',clean],['\ud83c\udf31','Xong giai \u0111o\u1ea1n 1','Tu\u1ea7n 1 \u2192 6',phase(1,6)],['\ud83c\udf93','V\u1ec1 \u0111\u00edch','Xong c\u1ea3 22 tu\u1ea7n',phase(1,NW)]
    ].map(function(x,i){ return {id:'b'+i,ic:x[0],n:x[1],d:x[2],ok:!!x[3]}; });
  }
  var showB=false;
  function badgesHTML(L){ return '<div class="bp-bdg">'+L.map(function(b){ return '<div class="'+(b.ok?'on':'')+'" title="'+esc(b.d)+'"><i>'+b.ic+'</i><b>'+esc(b.n)+'</b><small>'+esc(b.d)+'</small></div>'; }).join('')+'</div>'; }
  function checkNew(L){ var got=LS.get('bp_badges',{}), nw=L.filter(function(b){ return b.ok&&!got[b.id]; }); if(!nw.length) return; nw.forEach(function(b){ got[b.id]=Date.now(); }); LS.set('bp_badges',got);
    if(Object.keys(got).length>nw.length||nw.length<4) nw.slice(0,2).forEach(function(b,i){ setTimeout(function(){ toast('\ud83c\udf96 Huy hi\u1ec7u m\u1edbi: '+b.ic+' '+b.n); },600+i*2600); }); }
  function toast(t){ var d=document.createElement('div'); d.className='bp-toast'; d.textContent=t; document.body.appendChild(d); setTimeout(function(){ d.classList.add('on'); },20); setTimeout(function(){ d.classList.remove('on'); setTimeout(function(){ d.remove(); },400); },2400); }
  /* ---- Thi \u0111ua ---- */
  var rank=document.createElement('section'); rank.className='bp-rank'; rank.id='bpRank';
  var wb=document.getElementById('weekBox'); (wb&&wb.parentNode===host?wb:sec.nextSibling).after(rank);
  var rTab='w';
  function sha(t){ return crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)).then(function(b){ return Array.from(new Uint8Array(b)).slice(0,6).map(function(x){ return ('0'+x.toString(16)).slice(-2); }).join(''); }); }
  function loadRank(){
    rank.innerHTML='<div class="bp-rh"><h3>\ud83c\udfc6 Thi \u0111ua</h3></div><p class="bp-rm">\u0110ang t\u1ea3i\u2026</p>';
    if(!window.bpFB) return;
    window.bpFB().then(function(f){ if(!f.user) throw new Error('auth'); return Promise.all([f.F.getDoc(f.F.doc(f.db,'bp12_board','main')),sha(f.email)]); }).then(function(x){
      var sn=x[0], me=x[1]; if(!sn.exists()){ rank.querySelector('.bp-rm').textContent='B\u1ea3ng thi \u0111ua s\u1ebd c\u00f3 khi c\u00f4 c\u1eadp nh\u1eadt.'; return; }
      var B=sn.data(), rows=(B.rows||[]).slice(), when=B.at?new Date(B.at).toLocaleDateString('vi-VN',{day:'2-digit',month:'2-digit'}):'';
      function draw(){
        var L=rows.slice().sort(rTab==='w'?function(a,b){ return (b.w||0)-(a.w||0)||(b.s||0)-(a.s||0)||(b.d||0)-(a.d||0); }:function(a,b){ return (b.a||0)-(a.a||0)||(b.d||0)-(a.d||0); });
        if(rTab==='a') L=L.filter(function(r){ return (r.d||0)>=2; });
        var myI=L.findIndex(function(r){ return r.h===me; });
        var med=['\ud83e\udd47','\ud83e\udd48','\ud83e\udd49'];
        rank.innerHTML='<div class="bp-rh"><h3>\ud83c\udfc6 Thi \u0111ua</h3><span>'+(when?'c\u1eadp nh\u1eadt '+when:'')+'</span></div><div class="bp-rt"><button data-t="w" class="'+(rTab==='w'?'on':'')+'">Ch\u0103m ch\u1ec9 7 ng\u00e0y</button><button data-t="a" class="'+(rTab==='a'?'on':'')+'">\u0110i\u1ec3m trung b\u00ecnh</button></div>'+
          (myI>=0?'<p class="bp-rm">Em \u0111ang \u1edf <b>h\u1ea1ng '+(myI+1)+'/'+L.length+'</b>'+(myI>0?' \u00b7 c\u1ed1 l\u00ean, ch\u1ec9 c\u1ea7n v\u01b0\u1ee3t <b>'+esc(L[myI-1].n)+'</b>!':' \u00b7 gi\u1eef v\u1eefng nh\u00e9! \ud83c\udf89')+'</p>':'')+
          '<ol class="bp-rl">'+L.slice(0,10).map(function(r,i){ return '<li class="'+(r.h===me?'me':'')+'"><span class="k">'+(med[i]||(i+1))+'</span><b>'+esc(r.n)+'</b><span class="v">'+(rTab==='w'?(r.w||0)+'/7 ng\u00e0y \u00b7 \ud83d\udd25'+(r.s||0):(String((r.a||0).toFixed(2)).replace('.',','))+' \u0111i\u1ec3m \u00b7 '+(r.d||0)+' \u0111\u1ec1')+'</span></li>'; }).join('')+'</ol>'+
          (B.note?'<p class="bp-rm">\ud83d\udcac '+esc(B.note)+'</p>':'');
        [].forEach.call(rank.querySelectorAll('[data-t]'),function(b){ b.onclick=function(){ rTab=b.dataset.t; draw(); }; });
      }
      draw();
    }).catch(function(e){ rank.querySelector('.bp-rm').textContent='B\u1ea3ng thi \u0111ua s\u1ebd c\u00f3 khi c\u00f4 c\u1eadp nh\u1eadt.'; });
  }
  loadRank();

  function linkOf(L){ if(!L||L.soon) return null; return L.page?L.page+'.html'+(L.hash||''):'de-'+L.t+'.html'; }
  var rng=LS.get('bp_prog_rng','w');
  var TIPS2=['C\u00e2u n\u00e0o ngh\u0129 qu\u00e1 1 ph\u00fat: \u0111\u00e1nh d\u1ea5u, l\u00e0m c\u00e2u kh\u00e1c, cu\u1ed1i gi\u1edd quay l\u1ea1i.','Kh\u00f4ng b\u1ecf tr\u1ed1ng c\u00e2u n\u00e0o \u2013 sai kh\u00f4ng b\u1ecb tr\u1eeb \u0111i\u1ec3m.','\u0110\u1ecdc c\u00e2u h\u1ecfi tr\u01b0\u1edbc, g\u1ea1ch t\u1eeb kh\u00f3a, r\u1ed3i m\u1edbi qu\u00e9t b\u00e0i \u0111\u1ecdc.','C\u00e2u NOT / EXCEPT: lo\u1ea1i d\u1ea7n 3 ph\u01b0\u01a1ng \u00e1n c\u00f3 trong b\u00e0i.','T\u1eeb quy chi\u1ebfu (it, they, this): \u0111\u1ecdc c\u00e2u ngay TR\u01af\u1edaC n\u00f3.','S\u1eafp x\u1ebfp c\u00e2u: t\u00ecm c\u00e2u m\u1edf \u0111\u1ea7u kh\u00f4ng c\u00f3 t\u1eeb n\u1ed1i / \u0111\u1ea1i t\u1eeb.','\u0110i\u1ec1n c\u00e2u v\u00e0o \u0111o\u1ea1n: nh\u00ecn c\u00e2u tr\u01b0\u1edbc V\u00c0 c\u00e2u sau ch\u1ed7 tr\u1ed1ng.','M\u1ed7i t\u1ed1i 15 th\u1ebb t\u1eeb, \u00f4n l\u1ea1i t\u1eeb \u0111\u1ebfn h\u1ea1n \u2013 nh\u1edb l\u00e2u h\u01a1n h\u1ecdc d\u1ed3n.','L\u00e0m l\u1ea1i c\u00e2u sai sau 2\u20133 ng\u00e0y, kh\u00f4ng xem \u0111\u00e1p \u00e1n tr\u01b0\u1edbc.','Th\u00f4ng b\u00e1o / t\u1edd r\u01a1i: \u0111\u1ecdc ti\u00eau \u0111\u1ec1 v\u00e0 ch\u1eef in \u0111\u1eadm tr\u01b0\u1edbc.'];
  function firstName(){ var n=String(LS.get('btp12:name',null)||localStorage.getItem('btp12:name')||'').replace(/\(.*?\)/g,'').replace(/^(Ms|Mr|Mrs|C\u00f4|Th\u1ea7y)\.?\s+/i,'').trim(); var w=n.split(/\s+/).filter(Boolean); return w.length?w[w.length-1]:'em'; }
  function sceneSVG(night){ return night?'<svg viewBox="0 0 120 80" class="bp-wx"><circle cx="78" cy="26" r="16" fill="#FFE7A8"/><circle cx="85" cy="21" r="14" fill="#FDF1F4"/><g fill="#F8C9D6"><ellipse cx="52" cy="58" rx="34" ry="14"/><circle cx="40" cy="48" r="14"/><circle cx="62" cy="44" r="17"/></g><g fill="#FFD27A"><circle cx="20" cy="18" r="1.6"/><circle cx="104" cy="50" r="1.4"/><circle cx="30" cy="34" r="1.2"/></g></svg>':'<svg viewBox="0 0 120 80" class="bp-wx"><g stroke="#F5B941" stroke-width="3" stroke-linecap="round"><path d="M70 6v8M92 14l-6 6M48 14l6 6M100 34h-8"/></g><circle cx="70" cy="36" r="17" fill="#FFCE5C"/><g fill="#F8C9D6"><ellipse cx="54" cy="60" rx="36" ry="14"/><circle cx="42" cy="50" r="14"/><circle cx="64" cy="46" r="18"/></g></svg>'; }
  function weakList(){ var M=window.META; if(!M||!M.type) return []; var h=LS.get('bp_ontap',{hist:{}}).hist||{}, m={};
    Object.keys(h).forEach(function(k){ var t=M.type[k]; if(!t) return; m[t]=m[t]||[0,0]; m[t][1]++; if(h[k]) m[t][0]++; });
    return Object.keys(m).filter(function(t){ return m[t][1]>=2; }).map(function(t){ return {n:(M.types[t]||[t])[0],c:m[t][0],t:m[t][1],p:Math.round(m[t][0]/m[t][1]*100)}; }).sort(function(a,b){ return a.p-b.p; }).slice(0,3); }
  function chart(pts){ var W=300,H=96,P=14; if(!pts.length) return '<svg viewBox="0 0 '+W+' '+H+'" class="bp-ch"><path d="M'+P+' 70 H'+(W-P)+'" stroke="#F6B9CB" stroke-width="2" stroke-dasharray="4 5" fill="none"/></svg>';
    var n=pts.length, x=function(i){ return n===1?W/2:P+i*(W-2*P)/(n-1); }, y=function(v){ return H-18-(Math.max(0,v-3)/7)*(H-30); };
    var d=pts.map(function(p,i){ return (i?'L':'M')+x(i).toFixed(1)+' '+y(p.v).toFixed(1); }).join(' ');
    return '<svg viewBox="0 0 '+W+' '+H+'" class="bp-ch"><path d="'+d+'" fill="none" stroke="#EC7A9C" stroke-width="2.2" stroke-linejoin="round"/>'+pts.map(function(p,i){ return '<circle cx="'+x(i).toFixed(1)+'" cy="'+y(p.v).toFixed(1)+'" r="'+(i===n-1?4.5:3.2)+'" fill="'+(i===n-1?'#EC7A9C':'#fff')+'" stroke="#EC7A9C" stroke-width="1.8"/><text x="'+x(i).toFixed(1)+'" y="'+(H-3)+'" text-anchor="middle">'+p.l+'</text>'; }).join('')+'</svg>'; }
  function render(){
    var st=state(), sk=streak(), wc=weekCount(), last=LS.get('bp_last',null), sp=speed(), now=new Date(), hr=now.getHours();
    var pre=Date.now()<START && !Object.keys(st).some(function(k){ return st[k]&&/^w1-/.test(k); });
    var cur=currentWeek(), wk=WEEKS[cur-1], prog=pre?null:wkDone(wk), next=null;
    if(!pre) wk.sessions.some(function(s,bi){ return s.some(function(t,ti){ if(!st['w'+cur+'-b'+(bi+1)+'-'+ti]){ next={t:t[0],h:linkOf(t[2]),b:bi+1}; return true; } }); });
    var dn0=LS.get('bp_w0',{});
    if(pre){ W0.some(function(it,i){ if(!dn0[i]){ next={t:it[0],h:it[1]}; return true; } }); }
    var sc=ORDER.map(function(n){ var r=score(n); return r&&r.done>=40?{n:n,r:r,v:r.right/4,t:r.t||0}:null; }).filter(Boolean).sort(function(a,b){ return a.t-b.t; });
    var lastS=sc[sc.length-1];
    var greet=hr<11?'Ch\u00e0o bu\u1ed5i s\u00e1ng,':hr<14?'Ch\u00e0o bu\u1ed5i tr\u01b0a,':hr<18?'Ch\u00e0o bu\u1ed5i chi\u1ec1u,':'Ch\u00e0o bu\u1ed5i t\u1ed1i,';
    var h='<div class="bp-hi"><div><div class="bp-g">'+greet+'</div><div class="bp-nm">'+esc(firstName())+'!</div><div class="bp-sub">B\u1ee9t ph\u00e1 m\u1ed9t ch\u00fat m\u1ed7i ng\u00e0y \u2728</div></div>'+sceneSVG(hr>=18||hr<5)+'</div>';
    /* th\u1ebb phong \u0111\u1ed9 */
    var moodT, moodS;
    if(pre){ var days=Math.ceil((START-Date.now())/864e5); moodT='Kh\u1edfi \u0111\u1ed9ng th\u00f4i!'; moodS='C\u00f2n '+days+' ng\u00e0y n\u1eefa v\u00e0o Tu\u1ea7n 1 \u00b7 m\u1ed7i ng\u00e0y 15\u201320 ph\u00fat l\u00e0 \u0111\u1ee7 \ud83d\udc97'; }
    else if(lastS){ var prev=sc[sc.length-2], tg=target(lastS.n), up=prev?lastS.v-prev.v:0; moodT=lastS.v>=tg?'Phong \u0111\u1ed9 t\u1ed1t!':'C\u1ed1 th\u00eam ch\u00fat n\u1eefa!'; moodS='\u0110\u1ec1 '+lastS.n+': '+pt(lastS.v)+' \u0111i\u1ec3m'+(prev?(up>0?' \u00b7 t\u0103ng '+pt(up)+' \ud83d\udcc8':up<0?' \u00b7 gi\u1ea3m '+pt(-up):''):'')+' \u00b7 m\u1ee5c ti\u00eau '+pt(tg); }
    else { moodT='S\u1eb5n s\u00e0ng b\u1ee9t ph\u00e1!'; moodS='L\u00e0m \u0111\u1ec1 \u0111\u1ea7u ti\u00ean \u0111\u1ec3 c\u00f4 v\u00e0 em bi\u1ebft m\u00ecnh \u0111ang \u1edf \u0111\u00e2u \ud83d\udc97'; }
    h+='<div class="bp-mood"><div class="bp-orb"><i></i></div><div class="bp-mt"><small>Phong \u0111\u1ed9 h\u00f4m nay</small><b>'+moodT+'</b><span>'+moodS+'</span></div>'+(next&&next.h?'<a class="bp-cta" href="'+next.h+'">H\u1ecdc ti\u1ebfp <span>\u2192</span></a>':'<button class="bp-cta" type="button" data-open="1">M\u1edf tu\u1ea7n '+cur+' <span>\u2192</span></button>')+'</div>';
    /* nhi\u1ec7m v\u1ee5 */
    if(pre){
      h+='<div class="bp-sh"><b>Tu\u1ea7n 0 \u00b7 Kh\u1edfi \u0111\u1ed9ng</b><span>'+W0.filter(function(_,i){ return dn0[i]; }).length+'/'+W0.length+'</span></div><div class="bp-rt0">'+W0.map(function(it,i){ return '<label class="bp-ri'+(dn0[i]?' bp-d':'')+'"><span class="bp-no c'+(i%5)+'">'+(i+1)+'</span><span class="bp-tx">'+esc(it[0])+'</span><a href="'+it[1]+'">M\u1edf</a><input type="checkbox" data-w0="'+i+'"'+(dn0[i]?' checked':'')+'><i class="bp-ck"></i></label>'; }).join('')+'</div>';
    } else {
      var names=wk.redo?['S\u1eafp x\u1ebfp c\u00e2u','\u0110\u1ecdc hi\u1ec3u','\u0110i\u1ec1n t\u1eeb & c\u00e2u']:wk.tests.length===2?['\u0110\u1ec1 '+wk.tests[0],'\u0110\u1ec1 '+wk.tests[1],'Ch\u1eefa & l\u00e0m l\u1ea1i']:['L\u00e0m \u0111\u1ec1','Ch\u1eefa \u0111\u1ec1','L\u00e0m l\u1ea1i & c\u1ee7ng c\u1ed1'];
      var icons=['\ud83d\udcdd','\ud83d\udd0d','\ud83d\udd01'];
      h+='<div class="bp-sh"><b>Tu\u1ea7n '+cur+' \u00b7 '+esc(wk.title)+'</b><button type="button" data-open="1">Xem t\u1ea5t c\u1ea3</button></div><div class="bp-sess">'+wk.sessions.map(function(s,bi){ var d=s.filter(function(_,ti){ return st['w'+cur+'-b'+(bi+1)+'-'+ti]; }).length; return '<button type="button" class="bp-se s'+bi+'" data-open="1"><i>'+(icons[bi]||'\u2b50')+'</i><span><b>Bu\u1ed5i '+(bi+1)+' \u00b7 '+esc(names[bi]||'Bu\u1ed5i th\u00eam')+'</b><small>'+d+'/'+s.length+' nhi\u1ec7m v\u1ee5'+(d===s.length?' \u00b7 xong \u2713':'')+'</small></span><em>'+(d===s.length?'\u2713':'\u203a')+'</em></button>'; }).join('')+'</div>';
      var chips=wk.tests.map(function(n){ var r=score(n), tg=target(n); if(!r||r.done<40) return '<span class="bp-tg">\ud83c\udfaf \u0110\u1ec1 '+n+': \u0111\u1ea1t t\u1eeb '+pt(tg)+'</span>'; var ok=r.right/4>=tg; return '<span class="bp-tg '+(ok?'ok':'no')+'">'+(ok?'\u2713 ':'')+'\u0110\u1ec1 '+n+': '+pt(r.right/4)+' / '+pt(tg)+'</span>'; }).join('');
      if(chips) h+='<div class="bp-tgs">'+chips+'</div>';
    }
    h+='<div class="bp-slot"></div>';
    /* m\u1eb9o h\u00f4m nay */
    var tipI=Math.floor(Date.now()/864e5)%TIPS2.length;
    h+='<div class="bp-sh"><b>M\u1eb9o h\u00f4m nay</b></div><div class="bp-tip"><i>\u2661</i><span>'+esc(TIPS2[tipI])+'</span></div>';
    /* ti\u1ebfn b\u1ed9 */
    var since=rng==='w'?Date.now()-7*864e5:rng==='m'?Date.now()-30*864e5:0, rs=sc.filter(function(x){ return x.t>=since; });
    var avg=rs.length?rs.reduce(function(a,x){ return a+x.v; },0)/rs.length:null, cmt=avg==null?'Ch\u01b0a c\u00f3 \u0111\u1ec1 n\u00e0o trong kho\u1ea3ng n\u00e0y':avg>=8?'Tuy\u1ec7t v\u1eddi!':avg>=6.5?'Kh\u00e1 t\u1ed1t!':'C\u1ed1 l\u00ean!';
    var pts=rs.slice(-8).map(function(x){ return {v:x.v,l:'\u0110\u1ec1 '+x.n}; });
    h+='<div id="bpProg" class="bp-sh bp-sh2"><b>Ti\u1ebfn b\u1ed9 c\u1ee7a em</b></div><div class="bp-seg">'+[['w','Tu\u1ea7n'],['m','Th\u00e1ng'],['a','C\u1ea3 l\u1ed9 tr\u00ecnh']].map(function(o){ return '<button type="button" data-rg="'+o[0]+'" class="'+(rng===o[0]?'on':'')+'">'+o[1]+'</button>'; }).join('')+'</div>';
    h+='<div class="bp-score"><div class="bp-sc1"><b>'+(avg==null?'\u2013':pt(Math.round(avg*100)/100))+'</b><span><em>'+cmt+'</em>'+(avg==null?'L\u00e0m \u0111\u1ec1 \u0111\u1ec3 xem \u0111i\u1ec3m':'\u0110i\u1ec3m TB '+rs.length+' \u0111\u1ec1'+(rs.length>1?' \u00b7 cao nh\u1ea5t '+pt(Math.max.apply(null,rs.map(function(x){ return x.v; }))):''))+'</span></div><div class="bp-orb sm"><i></i></div>'+chart(pts)+'</div>';
    var wl=weakList();
    h+='<div class="bp-sh"><b>D\u1ea1ng c\u1ea7n c\u1ea3i thi\u1ec7n</b><a href="luyen-dang.html">Luy\u1ec7n</a></div><div class="bp-wk">'+(wl.length?wl.map(function(w){ return '<div><i>'+(w.p<50?'\ud83d\ude23':w.p<70?'\ud83d\ude10':'\ud83d\ude42')+'</i><span><b>'+esc(w.n)+'</b><small>\u0110\u00fang '+w.c+'/'+w.t+' c\u00e2u</small></span><em class="'+(w.p<70?'lo':'hi')+'">'+w.p+'%</em></div>'; }).join(''):'<div class="bp-empty">L\u00e0m \u0111\u1ec1 v\u00e0 S\u1ed5 l\u1ed7i sai \u0111\u1ec3 c\u00f4 ch\u1ec9 ra d\u1ea1ng em c\u00f2n y\u1ebfu.</div>')+'</div>';
    /* chu\u1ed7i ng\u00e0y */
    var dset=new Set(LS.get('bp_days',[])), dow=(now.getDay()+6)%7, wd=['T2','T3','T4','T5','T6','T7','CN'].map(function(l,i){ var x=new Date(now); x.setDate(now.getDate()-dow+i); return '<span class="'+(dset.has(fmt(x))?'on':'')+(i===dow?' td':'')+'">'+l+'</span>'; }).join('');
    h+='<div class="bp-sh"><b>Chu\u1ed7i ng\u00e0y h\u1ecdc</b><span>k\u1ec9 l\u1ee5c '+best()+' ng\u00e0y</span></div><div class="bp-stk"><i>\ud83d\udd25</i><div><b>'+sk+'</b> ng\u00e0y li\u00ean ti\u1ebfp<small>'+(sk>=7?'Em \u0111ang l\u00e0m r\u1ea5t tuy\u1ec7t! \ud83d\udd25':sk>=3?'\u0110ang v\u00e0o gu\u1ed3ng r\u1ed3i, gi\u1eef nh\u00e9!':sk?'Kh\u1edfi \u0111\u1ea7u t\u1ed1t \u2013 mai h\u1ecdc ti\u1ebfp nh\u00e9!':'H\u1ecdc h\u00f4m nay \u0111\u1ec3 b\u1eaft \u0111\u1ea7u chu\u1ed7i nh\u00e9!')+'</small></div><div class="bp-wd">'+wd+'</div></div>';
    /* nh\u1ecbp h\u1ecdc \u00b7 huy hi\u1ec7u \u00b7 \u0111\u1ed3ng b\u1ed9 */
    var r1=score('01'), sug=(!sp && r1 && r1.done>=40 && r1.right/4<6.5)?'<div class="bp-sug">\u0110\u1ec1 01 em \u0111\u01b0\u1ee3c '+pt(r1.right/4)+' \u0111i\u1ec3m \u2192 c\u00f4 g\u1ee3i \u00fd ch\u1ecdn <b>nh\u1ecbp Nh\u1eb9</b> \u0111\u1ec3 gi\u1eef s\u1ee9c t\u1edbi ng\u00e0y thi.</div>':'';
    h+='<div class="bp-spd"><span>Nh\u1ecbp h\u1ecdc:</span><button type="button" data-sp="chuan" class="'+(sp!=='nhe'?'on':'')+'">Chu\u1ea9n</button><button type="button" data-sp="nhe" class="'+(sp==='nhe'?'on':'')+'">Nh\u1eb9 \u00b7 B1+</button><small>'+(sp==='nhe'?'Tu\u1ea7n 2 \u0111\u1ec1: \u0111\u1ec1 th\u1ee9 hai l\u00e0 t\u00f9y ch\u1ecdn \u00b7 \u0110\u1ec1 16\u201317 t\u00f9y ch\u1ecdn \u00b7 m\u1ee5c ti\u00eau \u0111i\u1ec3m th\u1ea5p h\u01a1n 1,5':'\u0110\u1ee7 24 \u0111\u1ec1 theo l\u1ecbch \u00b7 m\u1ee5c ti\u00eau \u0111i\u1ec3m c\u1ee7a l\u1ed9 tr\u00ecnh')+'</small></div>'+sug;
    var BL=badgeList(), nb=BL.filter(function(b){ return b.ok; }).length, ss=window.bpSyncState||{};
    h+='<div class="bp-meta2"><button type="button" class="bp-bbtn" data-bd="1">\ud83c\udf96 Huy hi\u1ec7u '+nb+'/'+BL.length+(showB?' \u25b4':' \u25be')+'</button>'+(last&&last.h?'<a class="bp-bbtn bp-cont" href="'+esc(last.h)+'">\u21bb Ti\u1ebfp t\u1ee5c: '+esc(last.t)+'</a>':'')+'<span class="bp-sync">'+(ss.ok?'\u2714 Ti\u1ebfn \u0111\u1ed9 \u0111\u00e3 \u0111\u1ed3ng b\u1ed9 \u2013 h\u1ecdc tr\u00ean m\u00e1y n\u00e0o c\u0169ng gi\u1eef nguy\u00ean':ss.err?'\u26a0 Ch\u01b0a \u0111\u1ed3ng b\u1ed9 \u0111\u01b0\u1ee3c ('+esc(ss.err)+')':'\u23f3 \u0110ang \u0111\u1ed3ng b\u1ed9 ti\u1ebfn \u0111\u1ed9\u2026')+'</span></div>'+(showB?badgesHTML(BL):'');
    sec.innerHTML=h; checkNew(BL); var slot=sec.querySelector('.bp-slot'); if(slot) slot.appendChild(tiles);
    var fab=document.querySelector('.bpnav .bp-fab'); if(fab){ fab.href=next&&next.h?next.h:'#bpToday'; fab.title=next?'H\u1ecdc ti\u1ebfp: '+next.t:'H\u00f4m nay'; }
    [].forEach.call(sec.querySelectorAll('[data-open]'),function(b){ b.onclick=function(){ setSel(cur,true); }; });
    [].forEach.call(sec.querySelectorAll('[data-rg]'),function(b){ b.onclick=function(){ rng=b.dataset.rg; LS.set('bp_prog_rng',rng); render(); }; });
    [].forEach.call(sec.querySelectorAll('[data-sp]'),function(b){ b.onclick=function(){ LS.set('bp_speed',b.dataset.sp); render(); var rw=window.renderWeek; if(rw) rw(); }; });
    [].forEach.call(sec.querySelectorAll('[data-w0]'),function(c){ c.onchange=function(){ var dn=LS.get('bp_w0',{}); dn[c.dataset.w0]=c.checked?1:0; LS.set('bp_w0',dn); if(c.checked) markDay(); render(); }; });
    var bb=sec.querySelector('[data-bd]'); if(bb) bb.onclick=function(){ showB=!showB; render(); };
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
  var hb=tiles.querySelector('a[href="#bpToday"]'); if(hb) hb.addEventListener('click',function(){ showB=true; render(); });
  window.addEventListener('bp-synced',function(e){ try{ if((e.detail||[]).length){ var rr=G('render'); if(typeof rr==='function') rr(); else render(); } else render(); }catch(x){} });
  window.addEventListener('pageshow',function(){ try{ render(); }catch(e){} });
}
var go=function(){ try{ home(); }catch(e){ console.warn('bp-home',e); } };
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',go); else go();
})();
