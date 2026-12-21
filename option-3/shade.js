(function(){
  var P={
    '0':{bg:'#13311B',card:'#1B4024',alt:'#1A3F22',mist:'#1F4628',band:'#0F2415',foot:'#0B1D11'},
    '1':{bg:'#1C4426',card:'#245030',alt:'#22492C',mist:'#2A5634',band:'#163A20',foot:'#10291A'},
    '2':{bg:'#27553A',card:'#306244',alt:'#2D5C40',mist:'#366A4A',band:'#1E4A2F',foot:'#163A24'},
    '3':{bg:'#32654A',card:'#3B7253',alt:'#386D4F',mist:'#427A59',band:'#285A3B',foot:'#1D482E'}
  };
  var q=(location.search.match(/[?&]shade=(\d)/)||[])[1];
  try{ if(q!==undefined) sessionStorage.setItem('baraka-shade',q); else q=sessionStorage.getItem('baraka-shade'); }catch(e){}
  if(!q||!P[q]) return;
  var p=P[q],s=document.createElement('style');
  var v={'--bg':p.bg,'--card':p.card,'--alt':p.alt,'--mist':p.mist,'--band':p.band,'--foot':p.foot,'--gold':'#F8E85C','--sun':'#F8E85C','--warm':'#F8E85C','--line':'rgba(248,232,92,.18)','--rule':'rgba(248,232,92,.28)','--field':'rgba(248,232,92,.28)'};var css='';for(var k in v)css+=k+':'+v[k]+' !important;';s.textContent='html:root:root{'+css+'}';s.id='baraka-shade';
  document.head.appendChild(s);setInterval(function(){if(!document.getElementById('baraka-shade'))document.head.appendChild(s)},500);
  var names=['الحالية','أفتح درجة','أفتح درجتين','أفتح ثلاث درجات'];
  window.addEventListener('load',function(){setTimeout(function(){
    var b=document.createElement('div');b.dir='rtl';
    b.style.cssText='position:fixed;z-index:9999;top:0;left:50%;transform:translateX(-50%);background:#F8E85C;color:#10301A;font:700 12px IBM Plex Sans Arabic,sans-serif;padding:4px 12px;border-radius:0 0 4px 4px';
    b.textContent='الاقتراح الثالث بدرجة '+names[+q];document.body.appendChild(b);},1200);
  });
})();
