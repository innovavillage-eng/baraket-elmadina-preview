(function(){
  var b=document.getElementById('tkb'),t=document.getElementById('toast');if(!b)return;
  var a=new Audio('../audio/takbir.mp3');a.loop=true;a.preload='none';var timer;
  function show(msg){if(!t)return;t.textContent=msg;t.classList.add('show');clearTimeout(timer);timer=setTimeout(function(){t.classList.remove('show')},3500)}
  function set(on){b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)}
  b.addEventListener('click',function(){
    if(a.paused){set(true);a.play().then(function(){show('التكبيرات تعمل الآن واضغط مرة أخرى للإيقاف.')}).catch(function(){set(false);show('تعذر تشغيل الصوت على هذا الجهاز.')})}
    else{a.pause();set(false);show('تم إيقاف التكبيرات.')}
  });
  a.addEventListener('waiting',function(){if(!a.paused)show('جار تحميل التكبيرات.')});
})();
