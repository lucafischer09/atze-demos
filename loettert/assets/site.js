(function(){
var b=document.querySelector('.menu-btn'),n=document.getElementById('nav');
function set(o){n.classList.toggle('open',o);b.setAttribute('aria-expanded',o?'true':'false')}
if(b&&n){b.addEventListener('click',function(){set(!n.classList.contains('open'))});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&n.classList.contains('open')){set(false);b.focus()}});}
document.querySelectorAll('.copy').forEach(function(c){c.addEventListener('click',function(){
var t=c.getAttribute('data-copy'),f=function(){var el=document.getElementById(c.getAttribute('data-target'));if(el){var r=document.createRange();r.selectNodeContents(el);var s=getSelection();s.removeAllRanges();s.addRange(r)}c.textContent='Text markiert'};
if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(function(){c.textContent='Kopiert'},f)}else f();
setTimeout(function(){c.textContent='Kopieren'},2500)})});
})();
