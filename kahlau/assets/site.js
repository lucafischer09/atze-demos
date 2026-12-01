(function(){
var b=document.querySelector('.menu-btn'),n=document.getElementById('nav');
function set(o){b.setAttribute('aria-expanded',o);n.classList.toggle('open',o)}
b.addEventListener('click',function(){set(b.getAttribute('aria-expanded')!=='true')});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&b.getAttribute('aria-expanded')==='true'){set(false);b.focus()}});
document.querySelectorAll('.copy').forEach(function(c){c.addEventListener('click',function(){
var t=c.getAttribute('data-copy'),v=c.parentNode.querySelector('.val');
function fb(){var r=document.createRange();r.selectNodeContents(v);var s=getSelection();s.removeAllRanges();s.addRange(r);c.textContent='Text markiert'}
if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(function(){c.textContent='Kopiert'},fb)}else fb();
setTimeout(function(){c.textContent='Kopieren'},2000)})});
})();
