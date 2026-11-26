(function(){
  var cs=document.currentScript;
  var base=(cs&&cs.src||'').replace(/depo\.js.*$/,'');
  var N=parseInt(cs&&cs.getAttribute('data-n')||'5',10);
  function achar(){
    var els=document.querySelectorAll('body *'), i, e;
    for(i=0;i<els.length;i++){e=els[i]; if(e.childElementCount===0 && /Plano B[áa]sico/i.test(e.textContent)) return e;}
    var hs=document.querySelectorAll('h1,h2,h3');
    for(i=0;i<hs.length;i++){ if(/escolha\s+(o\s+seu|.*plano)/i.test(hs[i].textContent)) return hs[i]; }
    return null;
  }
  function montar(){
    if(document.getElementById('ilustra')) return;
    var alvo=achar(); if(!alvo) return;
    var sec=alvo; while(sec.parentElement && sec.tagName!=='SECTION' && sec.parentElement!==document.body) sec=sec.parentElement;
    var um=''; for(var k=1;k<=N;k++) um+='<img src="'+base+k+'.jpg" alt="" style="width:260px;flex:0 0 260px;margin-right:12px;border-radius:14px;box-shadow:0 4px 14px rgba(0,0,0,.15)">';
    var s=document.createElement('section'); s.id='ilustra';
    s.style.cssText='padding:36px 0 28px;background:#fff;text-align:center;font-family:Montserrat,sans-serif;overflow:hidden';
    s.innerHTML='<style>@keyframes ilustraRoda{from{transform:translateX(0)}to{transform:translateX(-50%)}}#ilustra .trilho{display:flex;width:max-content;animation:ilustraRoda '+(N*6)+'s linear infinite}#ilustra .trilho:active{animation-play-state:paused}</style>'+
      '<h2 style="font-size:24px;font-weight:900;line-height:1.2;margin:0 16px 14px;color:#1f1f1f">VEJA O QUE NOSSOS CLIENTES DIZEM</h2>'+
      '<div style="overflow:hidden;padding:4px 0 14px"><div class="trilho">'+um+um+'</div></div>'+
      '<p style="font-size:12px;color:#888;margin:4px 16px 0">Avaliação [4.9 de 5] ⭐⭐⭐⭐⭐</p>';
    sec.parentElement.insertBefore(s,sec);
  }
  setInterval(montar,800); montar();
})();
