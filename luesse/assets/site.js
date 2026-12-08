(function(){
var b=document.querySelector('.menubtn'),n=document.getElementById('hauptnav');
function set(o){b.setAttribute('aria-expanded',o);n.classList.toggle('open',o)}
if(b&&n){b.addEventListener('click',function(){set(b.getAttribute('aria-expanded')!=='true')});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&b.getAttribute('aria-expanded')==='true'){set(false);b.focus()}})}
document.querySelectorAll('.copybtn').forEach(function(btn){btn.addEventListener('click',function(){
var v=btn.getAttribute('data-copy'),old=btn.textContent;
function done(t){btn.textContent=t;setTimeout(function(){btn.textContent=old},1800)}
function fallback(){var r=document.createRange();r.selectNodeContents(btn.previousElementSibling);var s=getSelection();s.removeAllRanges();s.addRange(r);done('Text markiert')}
if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(v).then(function(){done('Kopiert')},fallback)}else fallback()})});
})();
