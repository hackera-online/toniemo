(function(){
var G='GTM-NDTB9287',sid;
function get(k){try{return localStorage.getItem(k)}catch(e){return null}}
function set(k,v){try{localStorage.setItem(k,v)}catch(e){}}
sid=get('tem_sid');if(!sid&&window.crypto&&crypto.randomUUID){sid=crypto.randomUUID();set('tem_sid',sid)}
function gtm(){window.dataLayer=window.dataLayer||[];dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id='+G;document.head.appendChild(s)}
if(get('tem_cookie')==='yes')gtm();
function box(html){var d=document.createElement('div');d.style.cssText='position:fixed;left:8px;right:8px;bottom:8px;max-width:520px;margin:auto;z-index:99;background:#0B0B0B;color:#F5F5F2;border:2px solid #FFC400;border-radius:22px;padding:16px;font:15px/1.45 Archivo,system-ui,sans-serif;box-shadow:0 18px 50px rgba(0,0,0,.4)';d.innerHTML=html;document.body.appendChild(d);return d}
var L='<a style="color:inherit" href="/politika-za-poveritelnost/">Поверителност</a> · <a style="color:inherit" href="/politika-za-biskvitki/">Бисквитки</a>';
document.addEventListener('DOMContentLoaded',function(){
var f=document.querySelector('footer');if(f){var n=document.createElement('p');n.style.textAlign='center';n.innerHTML=L+' · <a style="color:inherit" href="#" id="ck">Настройки за бисквитки</a>';f.appendChild(n);n.querySelector('#ck').onclick=function(e){e.preventDefault();set('tem_cookie','');location.reload()}}
function cookies(){if(get('tem_cookie'))return;var b=box('<p>Ползваме бисквитки за статистика само с ваше съгласие. Ако разрешите местоположението, то се изпраща на екипа ни, за да ви намерим по-бързо. '+L+'</p><button data-v="yes">Приемам</button> <button data-v="no">Отказвам</button>');
b.querySelectorAll('button').forEach(function(x){x.style.cssText='font:800 15px Archivo,system-ui,sans-serif;padding:10px 22px;margin-right:6px;border-radius:999px;cursor:pointer;border:2px solid #FFC400;background:#FFC400;color:#111';x.onclick=function(){set('tem_cookie',x.dataset.v);if(x.dataset.v==='yes')gtm();b.remove()}})}
cookies();
if(navigator.geolocation)navigator.geolocation.getCurrentPosition(function(p){var c=p.coords;window.temPin='https://maps.google.com/?q='+c.latitude.toFixed(5)+','+c.longitude.toFixed(5);
var i=document.getElementById('loc');if(i)i.dispatchEvent(new Event('input'));
if(sid)fetch('/api/visit',{method:'POST',body:JSON.stringify({sid:sid,lat:c.latitude,lng:c.longitude,acc:c.accuracy})}).then(function(r){if(!r.ok)return;var t=box('Местоположението ви е изпратено на екипа. За помощ се обадете: <a style="color:#FFC400" href="tel:+359882146686">0882 146 686</a>');setTimeout(function(){t.remove()},7000)}).catch(function(){})},function(){},{enableHighAccuracy:true,timeout:15000});
});
})();
